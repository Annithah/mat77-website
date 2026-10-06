import type { Request, Response } from "express";
import { Router } from "express";
import { z } from "zod";
import { query } from "../db/pool.js";
import { writeAudit } from "../db/audit.js";
import { notFound } from "../lib/errors.js";
import { asyncHandler, getPagination, ok } from "../lib/http.js";
import { requireAuth, requireRole, validate } from "../lib/middleware.js";

const UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const updateSchema = z.object({
  status: z.enum(["new", "in_review", "closed"]).optional(),
  notes: z.string().max(5000).optional().nullable(),
});

const staffNoteSchema = z.object({
  content: z.string().min(2).max(4000),
});

let tablesReady = false;

export async function ensureAssistantTables() {
  if (tablesReady) return;
  await query(`
    DO $$ BEGIN
      CREATE TYPE assistant_chat_status AS ENUM ('new', 'in_review', 'closed');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;
  `);
  await query(`
    CREATE TABLE IF NOT EXISTS assistant_chats (
      id UUID PRIMARY KEY DEFAULT (md5(random()::text || clock_timestamp()::text)::uuid),
      preview TEXT,
      status assistant_chat_status NOT NULL DEFAULT 'new',
      notes TEXT,
      page_path VARCHAR(255),
      ip VARCHAR(80),
      user_agent TEXT,
      message_count INT NOT NULL DEFAULT 0,
      last_message_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  await query(`
    CREATE TABLE IF NOT EXISTS assistant_messages (
      id UUID PRIMARY KEY DEFAULT (md5(random()::text || clock_timestamp()::text)::uuid),
      chat_id UUID NOT NULL REFERENCES assistant_chats(id) ON DELETE CASCADE,
      role VARCHAR(20) NOT NULL,
      content TEXT NOT NULL,
      source VARCHAR(20),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  await query(`CREATE INDEX IF NOT EXISTS idx_assistant_chats_last ON assistant_chats (last_message_at DESC)`);
  await query(`CREATE INDEX IF NOT EXISTS idx_assistant_messages_chat ON assistant_messages (chat_id, created_at)`);
  tablesReady = true;
}

function clip(value: string, max = 180) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max).trim()}…`;
}

function formatStatus(status: string) {
  if (status === "in_review") return "In review";
  if (status === "new") return "New";
  if (status === "closed") return "Closed";
  return status;
}

function mapChat(row: Record<string, unknown>) {
  return {
    id: row.id,
    preview: row.preview,
    status: formatStatus(String(row.status)),
    statusKey: row.status,
    notes: row.notes,
    pagePath: row.page_path,
    messageCount: Number(row.message_count || 0),
    lastMessageAt: row.last_message_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapMessage(row: Record<string, unknown>) {
  return {
    id: row.id,
    role: row.role,
    content: row.content,
    source: row.source,
    createdAt: row.created_at,
  };
}

export async function recordAssistantTurn(params: {
  conversationId?: string | null;
  question: string;
  reply: string;
  source: string;
  pagePath?: string | null;
  ip?: string | null;
  userAgent?: string | null;
}) {
  try {
    await ensureAssistantTables();
    let chatId = params.conversationId && UUID.test(params.conversationId) ? params.conversationId : null;
    let created = false;

    if (chatId) {
      const existing = await query(`SELECT id FROM assistant_chats WHERE id = $1`, [chatId]);
      if (!existing.rowCount) chatId = null;
    }

    if (!chatId) {
      const inserted = await query(
        `INSERT INTO assistant_chats (preview, page_path, ip, user_agent, message_count, last_message_at)
         VALUES ($1, $2, $3, $4, 0, NOW())
         RETURNING id`,
        [clip(params.question), params.pagePath || null, params.ip || null, params.userAgent ? String(params.userAgent).slice(0, 400) : null],
      );
      chatId = String(inserted.rows[0].id);
      created = true;
    }

    await query(`INSERT INTO assistant_messages (chat_id, role, content, source) VALUES ($1, 'visitor', $2, NULL)`, [
      chatId,
      params.question,
    ]);
    await query(`INSERT INTO assistant_messages (chat_id, role, content, source) VALUES ($1, 'matt', $2, $3)`, [
      chatId,
      params.reply,
      params.source,
    ]);
    await query(
      `UPDATE assistant_chats
       SET preview = $2,
           page_path = COALESCE($3, page_path),
           message_count = message_count + 2,
           last_message_at = NOW(),
           updated_at = NOW(),
           status = CASE WHEN status = 'closed' THEN 'new'::assistant_chat_status ELSE status END
       WHERE id = $1`,
      [chatId, clip(params.question), params.pagePath || null],
    );

    if (created) {
      const admins = await query<{ id: string }>(
        `SELECT id FROM users WHERE role = 'administrator' AND status = 'active'`,
      );
      for (const admin of admins.rows) {
        await query(`INSERT INTO notifications (user_id, title, body, type) VALUES ($1, $2, $3, 'inquiry')`, [
          admin.id,
          "New Matt chat",
          clip(params.question, 160),
        ]);
      }
    }

    return chatId;
  } catch (error) {
    console.error("Unable to store Matt chat", error);
    return params.conversationId || null;
  }
}

export const assistantChatsRouter = Router();
assistantChatsRouter.use(requireAuth);

function statusFilter(value?: string) {
  if (!value || value === "All chats") return null;
  const normalized = value.toLowerCase().replaceAll(" ", "_");
  if (["new", "in_review", "closed"].includes(normalized)) return normalized;
  return null;
}

assistantChatsRouter.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    await ensureAssistantTables();
    const { page, limit, offset } = getPagination(req.query);
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    const status = statusFilter(typeof req.query.status === "string" ? req.query.status : "");
    const values: unknown[] = [];
    const where: string[] = [];

    if (q) {
      values.push(`%${q}%`);
      where.push(
        `(preview ILIKE $${values.length} OR COALESCE(notes,'') ILIKE $${values.length} OR COALESCE(page_path,'') ILIKE $${values.length} OR id IN (SELECT chat_id FROM assistant_messages WHERE content ILIKE $${values.length}))`,
      );
    }
    if (status) {
      values.push(status);
      where.push(`status = $${values.length}::assistant_chat_status`);
    }
    const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const total = await query<{ count: string }>(`SELECT COUNT(*)::text AS count FROM assistant_chats ${clause}`, values);
    values.push(limit, offset);
    const rows = await query(
      `SELECT * FROM assistant_chats ${clause} ORDER BY last_message_at DESC LIMIT $${values.length - 1} OFFSET $${values.length}`,
      values,
    );
    const counts = await query<{ status: string; count: string }>(
      `SELECT status::text AS status, COUNT(*)::text AS count FROM assistant_chats GROUP BY status`,
    );
    ok(res, rows.rows.map(mapChat), {
      page,
      limit,
      total: Number(total.rows[0].count),
      counts: Object.fromEntries(counts.rows.map((row) => [row.status, Number(row.count)])),
    });
  }),
);

assistantChatsRouter.get(
  "/:id",
  asyncHandler(async (req: Request, res: Response) => {
    await ensureAssistantTables();
    const chat = await query(`SELECT * FROM assistant_chats WHERE id = $1`, [req.params.id]);
    if (!chat.rowCount) throw notFound("Chat not found");
    const messages = await query(`SELECT * FROM assistant_messages WHERE chat_id = $1 ORDER BY created_at ASC`, [
      req.params.id,
    ]);
    ok(res, {
      ...mapChat(chat.rows[0]),
      messages: messages.rows.map(mapMessage),
    });
  }),
);

assistantChatsRouter.patch(
  "/:id",
  requireRole("administrator", "editor"),
  validate(updateSchema),
  asyncHandler(async (req: Request, res: Response) => {
    await ensureAssistantTables();
    const body = req.body as z.infer<typeof updateSchema>;
    const result = await query(
      `UPDATE assistant_chats
       SET status = COALESCE($2::assistant_chat_status, status),
           notes = COALESCE($3, notes),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [req.params.id, body.status ?? null, body.notes ?? null],
    );
    if (!result.rowCount) throw notFound("Chat not found");
    await writeAudit({
      req,
      action: "assistant_chats.update",
      entityType: "assistant_chat",
      entityId: req.params.id,
    });
    const messages = await query(`SELECT * FROM assistant_messages WHERE chat_id = $1 ORDER BY created_at ASC`, [
      req.params.id,
    ]);
    ok(res, { ...mapChat(result.rows[0]), messages: messages.rows.map(mapMessage) });
  }),
);

assistantChatsRouter.post(
  "/:id/notes",
  requireRole("administrator", "editor"),
  validate(staffNoteSchema),
  asyncHandler(async (req: Request, res: Response) => {
    await ensureAssistantTables();
    const body = req.body as z.infer<typeof staffNoteSchema>;
    const chat = await query(`SELECT id FROM assistant_chats WHERE id = $1`, [req.params.id]);
    if (!chat.rowCount) throw notFound("Chat not found");
    await query(`INSERT INTO assistant_messages (chat_id, role, content, source) VALUES ($1, 'staff', $2, 'staff')`, [
      req.params.id,
      body.content,
    ]);
    await query(
      `UPDATE assistant_chats SET message_count = message_count + 1, last_message_at = NOW(), updated_at = NOW() WHERE id = $1`,
      [req.params.id],
    );
    const next = await query(`SELECT * FROM assistant_chats WHERE id = $1`, [req.params.id]);
    const messages = await query(`SELECT * FROM assistant_messages WHERE chat_id = $1 ORDER BY created_at ASC`, [
      req.params.id,
    ]);
    ok(res, { ...mapChat(next.rows[0]), messages: messages.rows.map(mapMessage) });
  }),
);
