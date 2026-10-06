import type { Request, Response } from "express";
import { Router } from "express";
import { z } from "zod";
import { query } from "../db/pool.js";
import { notFound } from "../lib/errors.js";
import { asyncHandler, created, ok } from "../lib/http.js";
import { requireAuth, requireRole, validate } from "../lib/middleware.js";

const schema = z.object({
  name: z.string().min(2).max(255),
  logoUrl: z.string().max(2000).optional().nullable(),
  websiteUrl: z.string().max(2000).optional().nullable(),
  isActive: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

function mapPartner(row: Record<string, unknown>) {
  return {
    id: row.id,
    name: row.name,
    logoUrl: row.logo_url,
    websiteUrl: row.website_url,
    isActive: row.is_active,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
  };
}

export const partnersRouter = Router();
partnersRouter.use(requireAuth);

partnersRouter.get(
  "/",
  asyncHandler(async (_req: Request, res: Response) => {
    const result = await query(`SELECT * FROM website_partners ORDER BY sort_order, name`);
    ok(res, result.rows.map(mapPartner));
  }),
);

partnersRouter.get(
  "/:id",
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`SELECT * FROM website_partners WHERE id = $1`, [req.params.id]);
    if (!result.rowCount) throw notFound("Partner not found");
    ok(res, mapPartner(result.rows[0]));
  }),
);

partnersRouter.post(
  "/",
  requireRole("administrator", "editor"),
  validate(schema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof schema>;
    const result = await query(
      `INSERT INTO website_partners (name, logo_url, website_url, is_active, sort_order)
       VALUES ($1,$2,$3,COALESCE($4, TRUE), COALESCE($5, 99))
       RETURNING *`,
      [body.name, body.logoUrl ?? null, body.websiteUrl ?? null, body.isActive, body.sortOrder],
    );
    created(res, mapPartner(result.rows[0]));
  }),
);

partnersRouter.patch(
  "/:id",
  requireRole("administrator", "editor"),
  validate(schema.partial()),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as Partial<z.infer<typeof schema>>;
    const result = await query(
      `UPDATE website_partners
       SET name = COALESCE($2, name),
           logo_url = CASE WHEN $3::text IS NULL THEN logo_url WHEN $3 = '' THEN NULL ELSE $3 END,
           website_url = CASE WHEN $4::text IS NULL THEN website_url WHEN $4 = '' THEN NULL ELSE $4 END,
           is_active = COALESCE($5, is_active),
           sort_order = COALESCE($6, sort_order)
       WHERE id = $1
       RETURNING *`,
      [req.params.id, body.name ?? null, body.logoUrl ?? null, body.websiteUrl ?? null, body.isActive ?? null, body.sortOrder ?? null],
    );
    if (!result.rowCount) throw notFound("Partner not found");
    ok(res, mapPartner(result.rows[0]));
  }),
);

partnersRouter.delete(
  "/:id",
  requireRole("administrator", "editor"),
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`DELETE FROM website_partners WHERE id = $1 RETURNING id`, [req.params.id]);
    if (!result.rowCount) throw notFound("Partner not found");
    ok(res, { deleted: true });
  }),
);
