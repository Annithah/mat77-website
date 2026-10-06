import type { Request, Response } from "express";
import { Router } from "express";
import { z } from "zod";
import { query } from "../db/pool.js";
import { writeAudit } from "../db/audit.js";
import { notFound } from "../lib/errors.js";
import { asyncHandler, created, ok, slugify } from "../lib/http.js";
import { requireAuth, requireRole, validate } from "../lib/middleware.js";

const mediaUrl = z.string().max(2000).optional().nullable();

const pageSchema = z.object({
  title: z.string().min(2).max(255).optional(),
  eyebrow: z.string().max(255).optional().nullable(),
  headline: z.string().optional().nullable(),
  body: z.string().optional().nullable(),
  status: z.enum(["draft", "published"]).optional(),
  sortOrder: z.number().int().optional(),
  imageUrl: mediaUrl,
  videoUrl: mediaUrl,
});

const serviceSchema = z.object({
  name: z.string().min(2).max(255),
  description: z.string().optional().nullable(),
  headline: z.string().optional().nullable(),
  body: z.string().optional().nullable(),
  highlights: z.string().optional().nullable(),
  icon: z.string().max(80).optional().nullable(),
  imageUrl: mediaUrl,
  isActive: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

const gatewaySchema = z.object({
  kind: z.enum(["support", "process", "why"]),
  title: z.string().min(2).max(255),
  description: z.string().optional().nullable(),
  icon: z.string().max(80).optional().nullable(),
  imageUrl: mediaUrl,
  stepNumber: z.string().max(8).optional().nullable(),
  isActive: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

const officeSchema = z.object({
  country: z.string().min(2).max(120),
  label: z.string().max(120).optional().nullable(),
  phone: z.string().min(4).max(50),
  email: z.union([z.string().email(), z.literal('')]).optional().nullable(),
  address: z.string().optional().nullable(),
  isLiaison: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

const statSchema = z.object({
  label: z.string().min(2).max(120).optional(),
  value: z.string().min(1).max(40).optional(),
  emoji: z.string().max(40).optional().nullable(),
  sortOrder: z.number().int().optional(),
});

const slideSchema = z.object({
  title: z.string().max(255).optional().nullable(),
  subtitle: z.string().optional().nullable(),
  imageUrl: mediaUrl,
  videoUrl: mediaUrl,
  isActive: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

export const contentRouter = Router();
contentRouter.use(requireAuth);

contentRouter.get(
  "/pages",
  asyncHandler(async (_req: Request, res: Response) => {
    const result = await query(`SELECT * FROM website_pages ORDER BY sort_order, title`);
    ok(res, result.rows.map(mapPage));
  }),
);

contentRouter.get(
  "/pages/:slug",
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`SELECT * FROM website_pages WHERE slug = $1`, [req.params.slug]);
    if (!result.rowCount) throw notFound("Page not found");
    ok(res, mapPage(result.rows[0]));
  }),
);

contentRouter.patch(
  "/pages/:slug",
  requireRole("administrator", "editor"),
  validate(pageSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof pageSchema>;
    const result = await query(
      `UPDATE website_pages
       SET title = COALESCE($2, title),
           eyebrow = COALESCE($3, eyebrow),
           headline = COALESCE($4, headline),
           body = COALESCE($5, body),
           status = COALESCE($6, status),
           sort_order = COALESCE($7, sort_order),
           image_url = CASE WHEN $9::text IS NULL THEN image_url WHEN $9 = '' THEN NULL ELSE $9 END,
           video_url = CASE WHEN $10::text IS NULL THEN video_url WHEN $10 = '' THEN NULL ELSE $10 END,
           updated_by = $8
       WHERE slug = $1
       RETURNING *`,
      [
        req.params.slug,
        body.title ?? null,
        body.eyebrow ?? null,
        body.headline ?? null,
        body.body ?? null,
        body.status ?? null,
        body.sortOrder ?? null,
        req.user!.id,
        body.imageUrl ?? null,
        body.videoUrl ?? null,
      ],
    );
    if (!result.rowCount) throw notFound("Page not found");
    await writeAudit({ req, action: "content.page_update", entityType: "website_page", entityId: result.rows[0].id });
    ok(res, mapPage(result.rows[0]));
  }),
);

contentRouter.get(
  "/services",
  asyncHandler(async (_req: Request, res: Response) => {
    const result = await query(`SELECT * FROM services ORDER BY sort_order, name`);
    ok(res, result.rows.map(mapService));
  }),
);

contentRouter.get(
  "/services/:id",
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`SELECT * FROM services WHERE id = $1`, [req.params.id]);
    if (!result.rowCount) throw notFound("Service not found");
    ok(res, mapService(result.rows[0]));
  }),
);

contentRouter.post(
  "/services",
  requireRole("administrator", "editor"),
  validate(serviceSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof serviceSchema>;
    const result = await query(
      `INSERT INTO services (name, slug, description, headline, body, highlights, icon, image_url, is_active, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,COALESCE($9, TRUE), COALESCE($10, 99))
       RETURNING *`,
      [
        body.name,
        slugify(body.name),
        body.description ?? null,
        body.headline ?? null,
        body.body ?? null,
        body.highlights ?? null,
        body.icon ?? null,
        body.imageUrl || null,
        body.isActive,
        body.sortOrder,
      ],
    );
    created(res, mapService(result.rows[0]));
  }),
);

contentRouter.patch(
  "/services/:id",
  requireRole("administrator", "editor"),
  validate(serviceSchema.partial()),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof serviceSchema>;
    const result = await query(
      `UPDATE services
       SET name = COALESCE($2, name),
           slug = CASE WHEN $2 IS NULL THEN slug ELSE $3 END,
           description = COALESCE($4, description),
           headline = COALESCE($9, headline),
           body = COALESCE($10, body),
           highlights = COALESCE($11, highlights),
           icon = COALESCE($5, icon),
           image_url = CASE WHEN $8::text IS NULL THEN image_url WHEN $8 = '' THEN NULL ELSE $8 END,
           is_active = COALESCE($6, is_active),
           sort_order = COALESCE($7, sort_order)
       WHERE id = $1
       RETURNING *`,
      [
        req.params.id,
        body.name ?? null,
        body.name ? slugify(body.name) : null,
        body.description ?? null,
        body.icon ?? null,
        body.isActive ?? null,
        body.sortOrder ?? null,
        body.imageUrl ?? null,
        body.headline ?? null,
        body.body ?? null,
        body.highlights ?? null,
      ],
    );
    if (!result.rowCount) throw notFound("Service not found");
    ok(res, mapService(result.rows[0]));
  }),
);

contentRouter.delete(
  "/services/:id",
  requireRole("administrator", "editor"),
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`DELETE FROM services WHERE id = $1 RETURNING id`, [req.params.id]);
    if (!result.rowCount) throw notFound("Service not found");
    ok(res, { deleted: true });
  }),
);

contentRouter.get(
  "/gateway",
  asyncHandler(async (_req: Request, res: Response) => {
    const result = await query(`SELECT * FROM gateway_items ORDER BY kind, sort_order`);
    ok(res, {
      support: result.rows.filter((row) => row.kind === "support").map(mapGateway),
      process: result.rows.filter((row) => row.kind === "process").map(mapGateway),
      why: result.rows.filter((row) => row.kind === "why").map(mapGateway),
    });
  }),
);

contentRouter.get(
  "/gateway/:id",
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`SELECT * FROM gateway_items WHERE id = $1`, [req.params.id]);
    if (!result.rowCount) throw notFound("Gateway item not found");
    ok(res, mapGateway(result.rows[0]));
  }),
);

contentRouter.post(
  "/gateway",
  requireRole("administrator", "editor"),
  validate(gatewaySchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof gatewaySchema>;
    const result = await query(
      `INSERT INTO gateway_items (kind, title, description, icon, image_url, step_number, is_active, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,COALESCE($7, TRUE), COALESCE($8, 99))
       RETURNING *`,
      [body.kind, body.title, body.description ?? null, body.icon ?? null, body.imageUrl || null, body.stepNumber ?? null, body.isActive, body.sortOrder],
    );
    created(res, mapGateway(result.rows[0]));
  }),
);

contentRouter.patch(
  "/gateway/:id",
  requireRole("administrator", "editor"),
  validate(gatewaySchema.partial()),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as Partial<z.infer<typeof gatewaySchema>>;
    const result = await query(
      `UPDATE gateway_items
       SET kind = COALESCE($2, kind),
           title = COALESCE($3, title),
           description = COALESCE($4, description),
           icon = COALESCE($5, icon),
           image_url = CASE WHEN $9::text IS NULL THEN image_url WHEN $9 = '' THEN NULL ELSE $9 END,
           step_number = COALESCE($6, step_number),
           is_active = COALESCE($7, is_active),
           sort_order = COALESCE($8, sort_order)
       WHERE id = $1
       RETURNING *`,
      [
        req.params.id,
        body.kind ?? null,
        body.title ?? null,
        body.description ?? null,
        body.icon ?? null,
        body.stepNumber ?? null,
        body.isActive ?? null,
        body.sortOrder ?? null,
        body.imageUrl ?? null,
      ],
    );
    if (!result.rowCount) throw notFound("Gateway item not found");
    ok(res, mapGateway(result.rows[0]));
  }),
);

contentRouter.delete(
  "/gateway/:id",
  requireRole("administrator", "editor"),
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`DELETE FROM gateway_items WHERE id = $1 RETURNING id`, [req.params.id]);
    if (!result.rowCount) throw notFound("Gateway item not found");
    ok(res, { deleted: true });
  }),
);

contentRouter.get(
  "/offices",
  asyncHandler(async (_req: Request, res: Response) => {
    const result = await query(`SELECT * FROM offices ORDER BY sort_order`);
    ok(res, result.rows.map(mapOffice));
  }),
);

contentRouter.get(
  "/offices/:id",
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`SELECT * FROM offices WHERE id = $1`, [req.params.id]);
    if (!result.rowCount) throw notFound("Office not found");
    ok(res, mapOffice(result.rows[0]));
  }),
);

contentRouter.post(
  "/offices",
  requireRole("administrator", "editor"),
  validate(officeSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof officeSchema>;
    const result = await query(
      `INSERT INTO offices (country, label, phone, email, address, is_liaison, sort_order)
       VALUES ($1,$2,$3,$4,$5,COALESCE($6, FALSE), COALESCE($7, 99))
       RETURNING *`,
      [body.country, body.label ?? body.country, body.phone, body.email || null, body.address ?? null, body.isLiaison, body.sortOrder],
    );
    created(res, mapOffice(result.rows[0]));
  }),
);

contentRouter.patch(
  "/offices/:id",
  requireRole("administrator", "editor"),
  validate(officeSchema.partial()),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as Partial<z.infer<typeof officeSchema>>;
    const result = await query(
      `UPDATE offices
       SET country = COALESCE($2, country),
           label = COALESCE($3, label),
           phone = COALESCE($4, phone),
           email = COALESCE($5, email),
           address = COALESCE($6, address),
           is_liaison = COALESCE($7, is_liaison),
           sort_order = COALESCE($8, sort_order)
       WHERE id = $1
       RETURNING *`,
      [
        req.params.id,
        body.country ?? null,
        body.label ?? null,
        body.phone ?? null,
        body.email || null,
        body.address ?? null,
        body.isLiaison ?? null,
        body.sortOrder ?? null,
      ],
    );
    if (!result.rowCount) throw notFound("Office not found");
    ok(res, mapOffice(result.rows[0]));
  }),
);

contentRouter.delete(
  "/offices/:id",
  requireRole("administrator", "editor"),
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`DELETE FROM offices WHERE id = $1 RETURNING id`, [req.params.id]);
    if (!result.rowCount) throw notFound("Office not found");
    ok(res, { deleted: true });
  }),
);

contentRouter.get(
  "/stats",
  asyncHandler(async (_req: Request, res: Response) => {
    const result = await query(`SELECT * FROM company_stats ORDER BY sort_order`);
    ok(
      res,
      result.rows.map((row) => ({
        id: row.id,
        label: row.label,
        value: row.value,
        emoji: row.emoji,
        sortOrder: row.sort_order,
      })),
    );
  }),
);

contentRouter.get(
  "/stats/:id",
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`SELECT * FROM company_stats WHERE id = $1`, [req.params.id]);
    if (!result.rowCount) throw notFound("Stat not found");
    const row = result.rows[0];
    ok(res, {
      id: row.id,
      label: row.label,
      value: row.value,
      emoji: row.emoji,
      sortOrder: row.sort_order,
    });
  }),
);

contentRouter.patch(
  "/stats/:id",
  requireRole("administrator", "editor"),
  validate(statSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof statSchema>;
    const result = await query(
      `UPDATE company_stats
       SET label = COALESCE($2, label),
           value = COALESCE($3, value),
           emoji = COALESCE($4, emoji),
           sort_order = COALESCE($5, sort_order),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [req.params.id, body.label ?? null, body.value ?? null, body.emoji ?? null, body.sortOrder ?? null],
    );
    if (!result.rowCount) throw notFound("Stat not found");
    ok(res, result.rows[0]);
  }),
);

contentRouter.post(
  "/stats",
  requireRole("administrator", "editor"),
  validate(z.object({
    label: z.string().min(2).max(120),
    value: z.string().min(1).max(40),
    emoji: z.string().max(40).optional().nullable(),
    sortOrder: z.number().int().optional(),
  })),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as { label: string; value: string; emoji?: string | null; sortOrder?: number };
    const result = await query(
      `INSERT INTO company_stats (label, value, emoji, sort_order)
       VALUES ($1,$2,$3, COALESCE($4, 99))
       RETURNING id, label, value, emoji, sort_order AS "sortOrder"`,
      [body.label, body.value, body.emoji ?? null, body.sortOrder],
    );
    created(res, result.rows[0]);
  }),
);

contentRouter.delete(
  "/stats/:id",
  requireRole("administrator", "editor"),
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`DELETE FROM company_stats WHERE id = $1 RETURNING id`, [req.params.id]);
    if (!result.rowCount) throw notFound("Stat not found");
    ok(res, { deleted: true });
  }),
);

contentRouter.get(
  "/settings",
  asyncHandler(async (_req: Request, res: Response) => {
    const result = await query(`SELECT key, value, updated_at FROM site_settings ORDER BY key`);
    ok(res, Object.fromEntries(result.rows.map((row) => [row.key, row.value])));
  }),
);

contentRouter.get(
  "/slides",
  asyncHandler(async (_req: Request, res: Response) => {
    const result = await query(`SELECT * FROM hero_slides ORDER BY sort_order, created_at`);
    ok(res, result.rows.map(mapSlide));
  }),
);

contentRouter.get(
  "/slides/:id",
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`SELECT * FROM hero_slides WHERE id = $1`, [req.params.id]);
    if (!result.rowCount) throw notFound("Slide not found");
    ok(res, mapSlide(result.rows[0]));
  }),
);

contentRouter.post(
  "/slides",
  requireRole("administrator", "editor"),
  validate(slideSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof slideSchema>;
    const result = await query(
      `INSERT INTO hero_slides (title, subtitle, image_url, video_url, is_active, sort_order)
       VALUES ($1,$2,$3,$4,COALESCE($5, TRUE), COALESCE($6, 99))
       RETURNING *`,
      [body.title ?? null, body.subtitle ?? null, body.imageUrl || null, body.videoUrl || null, body.isActive, body.sortOrder],
    );
    created(res, mapSlide(result.rows[0]));
  }),
);

contentRouter.patch(
  "/slides/:id",
  requireRole("administrator", "editor"),
  validate(slideSchema.partial()),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as Partial<z.infer<typeof slideSchema>>;
    const result = await query(
      `UPDATE hero_slides
       SET title = COALESCE($2, title),
           subtitle = COALESCE($3, subtitle),
           image_url = CASE WHEN $4::text IS NULL THEN image_url WHEN $4 = '' THEN NULL ELSE $4 END,
           video_url = CASE WHEN $5::text IS NULL THEN video_url WHEN $5 = '' THEN NULL ELSE $5 END,
           is_active = COALESCE($6, is_active),
           sort_order = COALESCE($7, sort_order),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [
        req.params.id,
        body.title ?? null,
        body.subtitle ?? null,
        body.imageUrl ?? null,
        body.videoUrl ?? null,
        body.isActive ?? null,
        body.sortOrder ?? null,
      ],
    );
    if (!result.rowCount) throw notFound("Slide not found");
    ok(res, mapSlide(result.rows[0]));
  }),
);

contentRouter.delete(
  "/slides/:id",
  requireRole("administrator", "editor"),
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`DELETE FROM hero_slides WHERE id = $1 RETURNING id`, [req.params.id]);
    if (!result.rowCount) throw notFound("Slide not found");
    ok(res, { deleted: true });
  }),
);

contentRouter.patch(
  "/settings",
  requireRole("administrator", "editor"),
  asyncHandler(async (req: Request, res: Response) => {
    const entries = Object.entries(req.body ?? {});
    for (const [key, value] of entries) {
      await query(
        `INSERT INTO site_settings (key, value) VALUES ($1,$2)
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
        [key, String(value)],
      );
    }
    const result = await query(`SELECT key, value FROM site_settings ORDER BY key`);
    ok(res, Object.fromEntries(result.rows.map((row) => [row.key, row.value])));
  }),
);

function mapPage(row: Record<string, unknown>) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    eyebrow: row.eyebrow,
    headline: row.headline,
    body: row.body,
    status: row.status,
    sortOrder: row.sort_order,
    imageUrl: row.image_url,
    videoUrl: row.video_url,
    updatedAt: row.updated_at,
  };
}

function mapService(row: Record<string, unknown>) {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    headline: row.headline,
    body: row.body,
    highlights: row.highlights,
    icon: row.icon,
    imageUrl: row.image_url,
    isActive: row.is_active,
    sortOrder: row.sort_order,
  };
}

function mapGateway(row: Record<string, unknown>) {
  return {
    id: row.id,
    kind: row.kind,
    title: row.title,
    description: row.description,
    icon: row.icon,
    imageUrl: row.image_url,
    stepNumber: row.step_number,
    isActive: row.is_active,
    sortOrder: row.sort_order,
  };
}

function mapSlide(row: Record<string, unknown>) {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    imageUrl: row.image_url,
    videoUrl: row.video_url,
    isActive: row.is_active,
    sortOrder: row.sort_order,
  };
}

function mapOffice(row: Record<string, unknown>) {
  return {
    id: row.id,
    country: row.country,
    label: row.label,
    phone: row.phone,
    email: row.email,
    address: row.address,
    isLiaison: row.is_liaison,
    sortOrder: row.sort_order,
  };
}
