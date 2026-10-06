import type { Request, Response } from "express";
import { Router } from "express";
import { z } from "zod";
import { query } from "../db/pool.js";
import { notFound } from "../lib/errors.js";
import { asyncHandler, created, getPagination, ok } from "../lib/http.js";
import { requireAuth, requireRole, validate } from "../lib/middleware.js";

const schema = z.object({
  name: z.string().min(2).max(255),
  country: z.string().max(120).optional().nullable(),
  city: z.string().max(120).optional().nullable(),
  websiteUrl: z.string().url().optional().nullable(),
  contactName: z.string().max(255).optional().nullable(),
  contactEmail: z.string().email().optional().nullable(),
  partnershipStatus: z.enum(["active", "pending", "paused"]).optional(),
  programsCount: z.number().int().min(0).optional(),
  studentsPlaced: z.number().int().min(0).optional(),
  notes: z.string().max(5000).optional().nullable(),
});

function mapUniversity(row: Record<string, unknown>) {
  return {
    id: row.id,
    name: row.name,
    country: row.country,
    city: row.city,
    websiteUrl: row.website_url,
    contactName: row.contact_name,
    contactEmail: row.contact_email,
    partnershipStatus: row.partnership_status,
    programsCount: row.programs_count,
    studentsPlaced: row.students_placed,
    notes: row.notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export const universitiesRouter = Router();
universitiesRouter.use(requireAuth);

universitiesRouter.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    const { page, limit, offset } = getPagination(req.query);
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    const status = typeof req.query.status === "string" ? req.query.status : "";
    const values: unknown[] = [];
    const where: string[] = [];

    if (q) {
      values.push(`%${q}%`);
      where.push(`(name ILIKE $${values.length} OR country ILIKE $${values.length} OR city ILIKE $${values.length})`);
    }
    if (status) {
      values.push(status);
      where.push(`partnership_status = $${values.length}::partnership_status`);
    }
    const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const total = await query<{ count: string }>(`SELECT COUNT(*)::text AS count FROM universities ${clause}`, values);
    values.push(limit, offset);
    const rows = await query(
      `SELECT * FROM universities ${clause} ORDER BY name ASC LIMIT $${values.length - 1} OFFSET $${values.length}`,
      values,
    );
    ok(res, rows.rows.map(mapUniversity), { page, limit, total: Number(total.rows[0].count) });
  }),
);

universitiesRouter.post(
  "/",
  requireRole("administrator", "editor"),
  validate(schema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof schema>;
    const result = await query(
      `INSERT INTO universities
        (name, country, city, website_url, contact_name, contact_email, partnership_status, programs_count, students_placed, notes)
       VALUES ($1,$2,$3,$4,$5,$6,COALESCE($7,'pending'), COALESCE($8,0), COALESCE($9,0), $10)
       RETURNING *`,
      [
        body.name,
        body.country ?? null,
        body.city ?? null,
        body.websiteUrl ?? null,
        body.contactName ?? null,
        body.contactEmail ?? null,
        body.partnershipStatus ?? null,
        body.programsCount ?? null,
        body.studentsPlaced ?? null,
        body.notes ?? null,
      ],
    );
    created(res, mapUniversity(result.rows[0]));
  }),
);

universitiesRouter.get(
  "/:id",
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`SELECT * FROM universities WHERE id = $1`, [req.params.id]);
    if (!result.rowCount) throw notFound("University partner not found");
    ok(res, mapUniversity(result.rows[0]));
  }),
);

universitiesRouter.patch(
  "/:id",
  requireRole("administrator", "editor"),
  validate(schema.partial()),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as Partial<z.infer<typeof schema>>;
    const result = await query(
      `UPDATE universities SET
         name = COALESCE($2, name),
         country = COALESCE($3, country),
         city = COALESCE($4, city),
         website_url = COALESCE($5, website_url),
         contact_name = COALESCE($6, contact_name),
         contact_email = COALESCE($7, contact_email),
         partnership_status = COALESCE($8, partnership_status),
         programs_count = COALESCE($9, programs_count),
         students_placed = COALESCE($10, students_placed),
         notes = COALESCE($11, notes)
       WHERE id = $1
       RETURNING *`,
      [
        req.params.id,
        body.name ?? null,
        body.country ?? null,
        body.city ?? null,
        body.websiteUrl ?? null,
        body.contactName ?? null,
        body.contactEmail ?? null,
        body.partnershipStatus ?? null,
        body.programsCount ?? null,
        body.studentsPlaced ?? null,
        body.notes ?? null,
      ],
    );
    if (!result.rowCount) throw notFound("University partner not found");
    ok(res, mapUniversity(result.rows[0]));
  }),
);

universitiesRouter.delete(
  "/:id",
  requireRole("administrator"),
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`DELETE FROM universities WHERE id = $1 RETURNING id`, [req.params.id]);
    if (!result.rowCount) throw notFound("University partner not found");
    ok(res, { deleted: true });
  }),
);
