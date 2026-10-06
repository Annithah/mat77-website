import type { Request, Response } from "express";
import { Router } from "express";
import { z } from "zod";
import { query } from "../db/pool.js";
import {
  asyncHandler,
  classifyTrafficSource,
  formatDuration,
  ok,
  parseDateRange,
  percentChange,
  previousRange,
} from "../lib/http.js";
import { requireAuth, validate } from "../lib/middleware.js";
import {
  avgEngagement,
  conversionRate,
  countEvents,
  sourceBreakdown,
  topPagesQuery,
  trafficSeries,
} from "./dashboard.js";

const trackSchema = z.object({
  path: z.string().min(1).max(255),
  pageTitle: z.string().max(255).optional(),
  referrer: z.string().max(1000).optional().nullable(),
  source: z.enum(["direct", "organic", "social", "referral"]).optional(),
  sessionId: z.string().max(80).optional(),
  durationSeconds: z.number().int().min(0).max(86_400).optional(),
  country: z.string().max(80).optional(),
});

export const analyticsRouter = Router();

analyticsRouter.post(
  "/track",
  validate(trackSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof trackSchema>;
    const source = classifyTrafficSource(body.referrer, body.source);
    await query(
      `INSERT INTO analytics_events (session_id, path, page_title, referrer, source, user_agent, country, duration_seconds)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [
        body.sessionId ?? null,
        body.path,
        body.pageTitle ?? null,
        body.referrer ?? req.get("referer") ?? null,
        source,
        req.get("user-agent") ?? null,
        body.country ?? null,
        body.durationSeconds ?? null,
      ],
    );
    ok(res, { recorded: true });
  }),
);

const privateAnalytics = Router();
privateAnalytics.use(requireAuth);

privateAnalytics.get(
  "/overview",
  asyncHandler(async (req: Request, res: Response) => {
    const range = parseDateRange(req.query);
    const previous = previousRange(range.from, range.to);
    const [visitors, prevVisitors, engagement, sources, pages, series] = await Promise.all([
      countEvents(range.from, range.to),
      countEvents(previous.from, previous.to),
      avgEngagement(range.from, range.to),
      sourceBreakdown(range.from, range.to),
      topPagesQuery(range.from, range.to, 10),
      trafficSeries(range.from, range.to),
    ]);
    const conversion = await conversionRate(range.from, range.to);

    ok(res, {
      period: range,
      visitors: {
        total: visitors,
        change: `${percentChange(visitors, prevVisitors)}%`,
      },
      engagement: formatDuration(engagement),
      conversionRate: `${conversion.toFixed(1)}%`,
      sources,
      topPages: pages,
      series,
    });
  }),
);

privateAnalytics.get(
  "/traffic",
  asyncHandler(async (req: Request, res: Response) => {
    const range = parseDateRange(req.query);
    ok(res, { series: await trafficSeries(range.from, range.to) });
  }),
);

privateAnalytics.get(
  "/sources",
  asyncHandler(async (req: Request, res: Response) => {
    const range = parseDateRange(req.query);
    ok(res, await sourceBreakdown(range.from, range.to));
  }),
);

privateAnalytics.get(
  "/pages",
  asyncHandler(async (req: Request, res: Response) => {
    const range = parseDateRange(req.query);
    ok(res, await topPagesQuery(range.from, range.to, Number(req.query.limit ?? 10)));
  }),
);

analyticsRouter.use(privateAnalytics);
