import type { Request, Response } from "express";
import { Router } from "express";
import { z } from "zod";
import { query } from "../db/pool.js";
import { notFound } from "../lib/errors.js";
import { asyncHandler, created, ok } from "../lib/http.js";
import { validate } from "../lib/middleware.js";
import { insertInquiry } from "./inquiries.js";
import { assistantRouter } from "./assistant.js";

const publicInquirySchema = z.object({
  name: z.string().min(2).max(255),
  email: z.string().email(),
  phone: z.string().max(50).optional().nullable(),
  organisation: z.string().max(255).optional().nullable(),
  interest: z.string().min(1).max(255).default("General inquiry"),
  message: z.string().min(4).max(5000),
  source: z.enum(["website", "gateway"]).optional(),
});

export const publicRouter = Router();
publicRouter.use("/assistant", assistantRouter);

async function firstWorkingQuery(attempts: string[]) {
  let lastError: unknown;
  for (const sql of attempts) {
    try {
      return await query(sql);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Database query failed");
}

publicRouter.get(
  "/site",
  asyncHandler(async (_req: Request, res: Response) => {
    let settings;
    let offices;
    let stats;
    let services;
    let partners;
    let pages;
    let gateway;
    let slides;
    try {
      [settings, offices, stats, services, partners, pages, gateway, slides] = await Promise.all([
        firstWorkingQuery([`SELECT key, value FROM site_settings`]),
        firstWorkingQuery([`SELECT country, label, phone, email, is_liaison FROM offices ORDER BY sort_order`]),
        firstWorkingQuery([`SELECT label, value, emoji FROM company_stats ORDER BY sort_order`]),
        firstWorkingQuery([
          `SELECT name, slug, description, headline, body, highlights, icon, image_url FROM services WHERE is_active = TRUE ORDER BY sort_order`,
          `SELECT name, slug, description, name AS headline, description AS body, NULL AS highlights, icon, NULL AS image_url FROM services WHERE is_active = TRUE ORDER BY sort_order`,
        ]),
        firstWorkingQuery([
          `SELECT name, logo_url, website_url FROM website_partners WHERE is_active = TRUE ORDER BY sort_order`,
        ]),
        firstWorkingQuery([
          `SELECT slug, title, eyebrow, headline, body, image_url, video_url FROM website_pages WHERE status = 'published' ORDER BY sort_order`,
          `SELECT slug, title, eyebrow, headline, body, NULL AS image_url, NULL AS video_url FROM website_pages WHERE status = 'published' ORDER BY sort_order`,
        ]),
        firstWorkingQuery([
          `SELECT kind, title, description, icon, image_url, step_number AS "stepNumber" FROM gateway_items WHERE is_active = TRUE ORDER BY sort_order`,
          `SELECT kind, title, description, icon, NULL AS image_url, step_number AS "stepNumber" FROM gateway_items WHERE is_active = TRUE ORDER BY sort_order`,
        ]),
        firstWorkingQuery([
          `SELECT id, title, subtitle, image_url, video_url, sort_order FROM hero_slides WHERE is_active = TRUE ORDER BY sort_order, created_at`,
          `SELECT NULL::uuid AS id, NULL AS title, NULL AS subtitle, NULL AS image_url, NULL AS video_url, 0 AS sort_order WHERE FALSE`,
        ]),
      ]);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Database query failed";
      res.status(503).json({
        success: false,
        error: { code: "DB_SCHEMA", message },
      });
      return;
    }

    ok(res, {
      settings: Object.fromEntries(settings.rows.map((row) => [row.key, row.value])),
      offices: offices.rows.map((row) => ({
        country: row.country,
        label: row.label,
        phone: row.phone,
        email: row.email,
        isLiaison: row.is_liaison,
      })),
      stats: stats.rows,
      services: services.rows.map((row) => ({
        name: row.name,
        slug: row.slug,
        description: row.description,
        headline: row.headline,
        body: row.body,
        highlights: row.highlights,
        icon: row.icon,
        imageUrl: row.image_url,
      })),
      partners: partners.rows.map((row) => ({
        name: row.name,
        logoUrl: row.logo_url,
        websiteUrl: row.website_url,
      })),
      pages: pages.rows.map((row) => ({
        slug: row.slug,
        title: row.title,
        eyebrow: row.eyebrow,
        headline: row.headline,
        body: row.body,
        imageUrl: row.image_url,
        videoUrl: row.video_url,
      })),
      gateway: {
        support: gateway.rows.filter((row) => row.kind === "support").map(mapPublicGateway),
        process: gateway.rows.filter((row) => row.kind === "process").map(mapPublicGateway),
        why: gateway.rows.filter((row) => row.kind === "why").map(mapPublicGateway),
      },
      slides: (slides?.rows ?? [])
        .filter((row) => row.id)
        .map((row) => ({
          id: row.id,
          title: row.title,
          subtitle: row.subtitle,
          imageUrl: row.image_url,
          videoUrl: row.video_url,
        })),
    });
  }),
);

publicRouter.get(
  "/pages/:slug",
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(
      `SELECT slug, title, eyebrow, headline, body FROM website_pages WHERE slug = $1 AND status = 'published'`,
      [req.params.slug],
    );
    if (!result.rowCount) throw notFound("Page not found");
    ok(res, result.rows[0]);
  }),
);

publicRouter.get(
  "/services/:slug",
  asyncHandler(async (req: Request, res: Response) => {
    let result;
    try {
      result = await query(
        `SELECT name, slug, description, headline, body, highlights, icon, image_url
         FROM services WHERE slug = $1 AND is_active = TRUE`,
        [req.params.slug],
      );
    } catch {
      result = await query(
        `SELECT name, slug, description, name AS headline, description AS body, NULL AS highlights, icon, NULL AS image_url
         FROM services WHERE slug = $1 AND is_active = TRUE`,
        [req.params.slug],
      );
    }
    if (!result.rowCount) throw notFound("Service not found");
    const row = result.rows[0];
    ok(res, {
      name: row.name,
      slug: row.slug,
      description: row.description,
      headline: row.headline,
      body: row.body,
      highlights: row.highlights,
      icon: row.icon,
      imageUrl: row.image_url,
    });
  }),
);

publicRouter.post(
  "/inquiries",
  validate(publicInquirySchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof publicInquirySchema>;
    const inquiry = await insertInquiry(
      {
        name: body.name,
        email: body.email,
        phone: body.phone,
        organisation: body.organisation,
        interest: body.interest,
        message: body.message,
      },
      body.source ?? "website",
    );
    created(res, {
      id: inquiry.id,
      message: "Thank you. The MAT77 team will get back to you shortly.",
    });
  }),
);

function mapPublicGateway(row: Record<string, unknown>) {
  return {
    kind: row.kind,
    title: row.title,
    description: row.description,
    icon: row.icon,
    imageUrl: row.image_url,
    stepNumber: row.stepNumber,
  };
}
