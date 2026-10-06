import type { Request, Response } from "express";
import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { query } from "../db/pool.js";
import { writeAudit } from "../db/audit.js";
import { conflict, notFound } from "../lib/errors.js";
import { asyncHandler, created, getPagination, initialsFromName, ok } from "../lib/http.js";
import { requireAuth, requireRole, validate } from "../lib/middleware.js";

const createSchema = z.object({
  email: z.string().email(),
  fullName: z.string().min(2).max(255),
  role: z.enum(["administrator", "editor", "viewer"]).default("editor"),
  jobTitle: z.string().min(2).max(120).optional(),
  password: z.string().min(8).max(72).optional(),
  status: z.enum(["active", "invited", "suspended"]).optional(),
});

const updateSchema = z.object({
  fullName: z.string().min(2).max(255).optional(),
  role: z.enum(["administrator", "editor", "viewer"]).optional(),
  jobTitle: z.string().min(2).max(120).optional(),
  status: z.enum(["active", "invited", "suspended"]).optional(),
});

function mapUser(row: Record<string, unknown>) {
  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    initials: row.initials,
    role: row.role,
    status: row.status,
    jobTitle: row.job_title,
    lastLoginAt: row.last_login_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export const usersRouter = Router();
usersRouter.use(requireAuth);

usersRouter.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    const { page, limit, offset } = getPagination(req.query);
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    const role = typeof req.query.role === "string" ? req.query.role : "";
    const values: unknown[] = [];
    const where: string[] = [];

    if (q) {
      values.push(`%${q}%`);
      where.push(`(full_name ILIKE $${values.length} OR email ILIKE $${values.length})`);
    }
    if (role) {
      values.push(role);
      where.push(`role = $${values.length}`);
    }
    const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";

    const total = await query<{ count: string }>(`SELECT COUNT(*)::text AS count FROM users ${clause}`, values);
    values.push(limit, offset);
    const rows = await query(
      `SELECT id, email, full_name, initials, role, status, job_title, last_login_at, created_at, updated_at
       FROM users ${clause}
       ORDER BY created_at DESC
       LIMIT $${values.length - 1} OFFSET $${values.length}`,
      values,
    );

    ok(res, rows.rows.map(mapUser), {
      page,
      limit,
      total: Number(total.rows[0].count),
    });
  }),
);

usersRouter.post(
  "/",
  requireRole("administrator"),
  validate(createSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof createSchema>;
    const exists = await query(`SELECT id FROM users WHERE lower(email) = lower($1)`, [body.email]);
    if (exists.rowCount) throw conflict("A team member with this email already exists");

    const password = body.password ?? `Invite${cryptoRandom()}`;
    const hash = await bcrypt.hash(password, 12);
    const status = body.status ?? (body.password ? "active" : "invited");
    const result = await query(
      `INSERT INTO users (email, password_hash, full_name, initials, role, status, job_title)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING id, email, full_name, initials, role, status, job_title, last_login_at, created_at, updated_at`,
      [
        body.email.toLowerCase(),
        hash,
        body.fullName,
        initialsFromName(body.fullName),
        body.role,
        status,
        body.jobTitle ?? "Team member",
      ],
    );
    await writeAudit({
      req,
      action: "users.create",
      entityType: "user",
      entityId: result.rows[0].id as string,
    });
    created(res, {
      ...mapUser(result.rows[0]),
      temporaryPassword: body.password ? undefined : password,
    });
  }),
);

usersRouter.patch(
  "/:id",
  requireRole("administrator"),
  validate(updateSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof updateSchema>;
    const result = await query(
      `UPDATE users
       SET full_name = COALESCE($2, full_name),
           role = COALESCE($3, role),
           job_title = COALESCE($4, job_title),
           status = COALESCE($5, status),
           initials = CASE WHEN $2 IS NULL THEN initials ELSE $6 END
       WHERE id = $1
       RETURNING id, email, full_name, initials, role, status, job_title, last_login_at, created_at, updated_at`,
      [
        req.params.id,
        body.fullName ?? null,
        body.role ?? null,
        body.jobTitle ?? null,
        body.status ?? null,
        body.fullName ? initialsFromName(body.fullName) : null,
      ],
    );
    if (!result.rowCount) throw notFound("Team member not found");
    await writeAudit({ req, action: "users.update", entityType: "user", entityId: req.params.id });
    ok(res, mapUser(result.rows[0]));
  }),
);

usersRouter.delete(
  "/:id",
  requireRole("administrator"),
  asyncHandler(async (req: Request, res: Response) => {
    if (req.params.id === req.user!.id) {
      throw conflict("You cannot remove your own account");
    }
    const result = await query(`DELETE FROM users WHERE id = $1 RETURNING id`, [req.params.id]);
    if (!result.rowCount) throw notFound("Team member not found");
    await writeAudit({ req, action: "users.delete", entityType: "user", entityId: req.params.id });
    ok(res, { deleted: true });
  }),
);

function cryptoRandom() {
  return Math.random().toString(36).slice(2, 10) + "A1!";
}
