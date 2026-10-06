import type { Request, Response } from "express";
import { Router } from "express";
import { z } from "zod";
import { query } from "../db/pool.js";
import { writeAudit } from "../db/audit.js";
import { notFound } from "../lib/errors.js";
import {
  asyncHandler,
  created,
  getPagination,
  initialsFromName,
  ok,
  toneFromName,
} from "../lib/http.js";
import { requireAuth, requireRole, validate } from "../lib/middleware.js";

const createSchema = z.object({
  name: z.string().min(2).max(255),
  email: z.string().email().optional().nullable(),
  phone: z.string().max(50).optional().nullable(),
  organisation: z.string().max(255).optional().nullable(),
  interest: z.string().min(2).max(255),
  message: z.string().max(5000).optional().nullable(),
  status: z.enum(["new", "in_review", "qualified", "closed"]).optional(),
  source: z.enum(["website", "dashboard", "gateway"]).optional(),
  assignedTo: z.string().uuid().optional().nullable(),
  notes: z.string().max(5000).optional().nullable(),
});

const updateSchema = createSchema.partial();
const statusSchema = z.object({
  status: z.enum(["new", "in_review", "qualified", "closed"]),
  notes: z.string().max(5000).optional(),
});

function mapInquiry(row: Record<string, unknown>) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    organisation: row.organisation,
    interest: row.interest,
    message: row.message,
    status: formatStatus(String(row.status)),
    statusKey: row.status,
    source: row.source,
    initials: row.initials,
    tone: row.tone,
    assignedTo: row.assigned_to,
    notes: row.notes,
    received: row.created_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function formatStatus(status: string) {
  if (status === "in_review") return "In review";
  if (status === "new") return "New";
  if (status === "qualified") return "Qualified";
  if (status === "closed") return "Closed";
  return status;
}

function statusFilter(value?: string) {
  if (!value || value === "All inquiries") return null;
  const normalized = value.toLowerCase().replaceAll(" ", "_");
  if (["new", "in_review", "qualified", "closed"].includes(normalized)) return normalized;
  return null;
}

export const inquiriesRouter = Router();
inquiriesRouter.use(requireAuth);

inquiriesRouter.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    const { page, limit, offset } = getPagination(req.query);
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    const status = statusFilter(typeof req.query.status === "string" ? req.query.status : "");
    const values: unknown[] = [];
    const where: string[] = [];

    if (q) {
      values.push(`%${q}%`);
      where.push(
        `(name ILIKE $${values.length} OR organisation ILIKE $${values.length} OR interest ILIKE $${values.length} OR COALESCE(email,'') ILIKE $${values.length})`,
      );
    }
    if (status) {
      values.push(status);
      where.push(`status = $${values.length}::inquiry_status`);
    }
    const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const total = await query<{ count: string }>(`SELECT COUNT(*)::text AS count FROM inquiries ${clause}`, values);
    values.push(limit, offset);
    const rows = await query(
      `SELECT * FROM inquiries ${clause} ORDER BY created_at DESC LIMIT $${values.length - 1} OFFSET $${values.length}`,
      values,
    );
    const counts = await query<{ status: string; count: string }>(
      `SELECT status::text AS status, COUNT(*)::text AS count FROM inquiries GROUP BY status`,
    );

    ok(res, rows.rows.map(mapInquiry), {
      page,
      limit,
      total: Number(total.rows[0].count),
      counts: Object.fromEntries(counts.rows.map((row) => [row.status, Number(row.count)])),
    });
  }),
);

inquiriesRouter.get(
  "/export",
  asyncHandler(async (req: Request, res: Response) => {
    const status = statusFilter(typeof req.query.status === "string" ? req.query.status : "");
    const result = status
      ? await query(`SELECT * FROM inquiries WHERE status = $1::inquiry_status ORDER BY created_at DESC`, [status])
      : await query(`SELECT * FROM inquiries ORDER BY created_at DESC`);

    const header = ["Name", "Email", "Organisation", "Interest", "Status", "Source", "Received"];
    const lines = [
      header.join(","),
      ...result.rows.map((row) =>
        [
          csv(row.name),
          csv(row.email),
          csv(row.organisation),
          csv(row.interest),
          csv(formatStatus(row.status)),
          csv(row.source),
          csv(new Date(row.created_at).toISOString()),
        ].join(","),
      ),
    ];
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=mat77-inquiries.csv");
    res.send(lines.join("\n"));
  }),
);

inquiriesRouter.get(
  "/:id",
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`SELECT * FROM inquiries WHERE id = $1`, [req.params.id]);
    if (!result.rowCount) throw notFound("Inquiry not found");
    const activities = await query(
      `SELECT id, action, detail, created_at, user_id FROM inquiry_activities WHERE inquiry_id = $1 ORDER BY created_at DESC`,
      [req.params.id],
    );
    ok(res, {
      ...mapInquiry(result.rows[0]),
      activities: activities.rows.map((row) => ({
        id: row.id,
        action: row.action,
        detail: row.detail,
        userId: row.user_id,
        createdAt: row.created_at,
      })),
    });
  }),
);

inquiriesRouter.post(
  "/",
  requireRole("administrator", "editor"),
  validate(createSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof createSchema>;
    const result = await insertInquiry(body, body.source ?? "dashboard", req.user!.id);
    await writeAudit({ req, action: "inquiries.create", entityType: "inquiry", entityId: String(result.id) });
    created(res, result);
  }),
);

inquiriesRouter.patch(
  "/:id",
  requireRole("administrator", "editor"),
  validate(updateSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof updateSchema>;
    const result = await query(
      `UPDATE inquiries SET
         name = COALESCE($2, name),
         email = COALESCE($3, email),
         phone = COALESCE($4, phone),
         organisation = COALESCE($5, organisation),
         interest = COALESCE($6, interest),
         message = COALESCE($7, message),
         status = COALESCE($8, status),
         source = COALESCE($9, source),
         assigned_to = COALESCE($10, assigned_to),
         notes = COALESCE($11, notes),
         initials = CASE WHEN $2 IS NULL THEN initials ELSE $12 END
       WHERE id = $1
       RETURNING *`,
      [
        req.params.id,
        body.name ?? null,
        body.email ?? null,
        body.phone ?? null,
        body.organisation ?? null,
        body.interest ?? null,
        body.message ?? null,
        body.status ?? null,
        body.source ?? null,
        body.assignedTo ?? null,
        body.notes ?? null,
        body.name ? initialsFromName(body.name) : null,
      ],
    );
    if (!result.rowCount) throw notFound("Inquiry not found");
    await query(
      `INSERT INTO inquiry_activities (inquiry_id, user_id, action, detail)
       VALUES ($1,$2,'updated','Inquiry details updated')`,
      [req.params.id, req.user!.id],
    );
    ok(res, mapInquiry(result.rows[0]));
  }),
);

inquiriesRouter.patch(
  "/:id/status",
  requireRole("administrator", "editor"),
  validate(statusSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof statusSchema>;
    const result = await query(
      `UPDATE inquiries SET status = $2, notes = COALESCE($3, notes) WHERE id = $1 RETURNING *`,
      [req.params.id, body.status, body.notes ?? null],
    );
    if (!result.rowCount) throw notFound("Inquiry not found");
    await query(
      `INSERT INTO inquiry_activities (inquiry_id, user_id, action, detail)
       VALUES ($1,$2,'status_changed',$3)`,
      [req.params.id, req.user!.id, `Status moved to ${formatStatus(body.status)}`],
    );
    ok(res, mapInquiry(result.rows[0]));
  }),
);

inquiriesRouter.delete(
  "/:id",
  requireRole("administrator"),
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`DELETE FROM inquiries WHERE id = $1 RETURNING id`, [req.params.id]);
    if (!result.rowCount) throw notFound("Inquiry not found");
    await writeAudit({ req, action: "inquiries.delete", entityType: "inquiry", entityId: req.params.id });
    ok(res, { deleted: true });
  }),
);

export async function insertInquiry(
  body: z.infer<typeof createSchema>,
  source: "website" | "dashboard" | "gateway",
  userId?: string,
) {
  const result = await query(
    `INSERT INTO inquiries (name, email, phone, organisation, interest, message, status, source, initials, tone, assigned_to, notes)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
     RETURNING *`,
    [
      body.name,
      body.email ?? null,
      body.phone ?? null,
      body.organisation ?? null,
      body.interest,
      body.message ?? null,
      body.status ?? "new",
      source,
      initialsFromName(body.name),
      toneFromName(body.name),
      body.assignedTo ?? null,
      body.notes ?? null,
    ],
  );
  await query(
    `INSERT INTO inquiry_activities (inquiry_id, user_id, action, detail)
     VALUES ($1,$2,'created',$3)`,
    [result.rows[0].id, userId ?? null, source === "website" ? "Submitted from public website" : "Created in dashboard"],
  );

  const admins = await query<{ id: string }>(
    `SELECT id FROM users WHERE role = 'administrator' AND status = 'active'`,
  );
  for (const admin of admins.rows) {
    await query(
      `INSERT INTO notifications (user_id, title, body, type)
       VALUES ($1,$2,$3,'inquiry')`,
      [admin.id, `New inquiry from ${body.name}`, `${body.interest}${body.organisation ? ` · ${body.organisation}` : ""}`],
    );
  }

  return mapInquiry(result.rows[0]);
}

function csv(value: unknown) {
  const text = value == null ? "" : String(value);
  if (/[",\n]/.test(text)) return `"${text.replaceAll('"', '""')}"`;
  return text;
}
