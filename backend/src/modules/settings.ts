import type { Request, Response } from "express";
import { Router } from "express";
import { z } from "zod";
import { query } from "../db/pool.js";
import { asyncHandler, ok } from "../lib/http.js";
import { requireAuth, requireRole, validate } from "../lib/middleware.js";

const workspaceSchema = z.record(z.string(), z.unknown());

export const settingsRouter = Router();
settingsRouter.use(requireAuth);

settingsRouter.get(
  "/workspace",
  asyncHandler(async (_req: Request, res: Response) => {
    const result = await query(`SELECT key, value FROM workspace_settings ORDER BY key`);
    ok(res, Object.fromEntries(result.rows.map((row) => [row.key, row.value])));
  }),
);

settingsRouter.patch(
  "/workspace",
  requireRole("administrator"),
  validate(workspaceSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    for (const [key, value] of Object.entries(body)) {
      await query(
        `INSERT INTO workspace_settings (key, value)
         VALUES ($1, $2::jsonb)
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
        [key, JSON.stringify(value)],
      );
    }
    const result = await query(`SELECT key, value FROM workspace_settings ORDER BY key`);
    ok(res, Object.fromEntries(result.rows.map((row) => [row.key, row.value])));
  }),
);

settingsRouter.get(
  "/audit",
  requireRole("administrator"),
  asyncHandler(async (req: Request, res: Response) => {
    const limit = Math.min(100, Number(req.query.limit ?? 30));
    const result = await query(
      `SELECT a.id, a.action, a.entity_type, a.entity_id, a.metadata, a.ip_address, a.created_at,
              u.full_name, u.email
       FROM audit_logs a
       LEFT JOIN users u ON u.id = a.user_id
       ORDER BY a.created_at DESC
       LIMIT $1`,
      [limit],
    );
    ok(
      res,
      result.rows.map((row) => ({
        id: row.id,
        action: row.action,
        entityType: row.entity_type,
        entityId: row.entity_id,
        metadata: row.metadata,
        ipAddress: row.ip_address,
        actor: row.full_name,
        actorEmail: row.email,
        createdAt: row.created_at,
      })),
    );
  }),
);
