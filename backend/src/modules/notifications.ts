import type { Request, Response } from "express";
import { Router } from "express";
import { query } from "../db/pool.js";
import { notFound } from "../lib/errors.js";
import { asyncHandler, ok } from "../lib/http.js";
import { requireAuth } from "../lib/middleware.js";

export const notificationsRouter = Router();
notificationsRouter.use(requireAuth);

notificationsRouter.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    const unreadOnly = req.query.unread === "true";
    const result = await query(
      `SELECT id, title, body, type, is_read, created_at
       FROM notifications
       WHERE user_id = $1 ${unreadOnly ? "AND is_read = FALSE" : ""}
       ORDER BY created_at DESC
       LIMIT 50`,
      [req.user!.id],
    );
    const unread = await query<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM notifications WHERE user_id = $1 AND is_read = FALSE`,
      [req.user!.id],
    );
    ok(
      res,
      result.rows.map((row) => ({
        id: row.id,
        title: row.title,
        body: row.body,
        type: row.type,
        isRead: row.is_read,
        createdAt: row.created_at,
      })),
      { unread: Number(unread.rows[0].count) },
    );
  }),
);

notificationsRouter.patch(
  "/read-all",
  asyncHandler(async (req: Request, res: Response) => {
    await query(`UPDATE notifications SET is_read = TRUE WHERE user_id = $1 AND is_read = FALSE`, [req.user!.id]);
    ok(res, { updated: true });
  }),
);

notificationsRouter.patch(
  "/:id/read",
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(
      `UPDATE notifications SET is_read = TRUE WHERE id = $1 AND user_id = $2 RETURNING id`,
      [req.params.id, req.user!.id],
    );
    if (!result.rowCount) throw notFound("Notification not found");
    ok(res, { updated: true });
  }),
);
