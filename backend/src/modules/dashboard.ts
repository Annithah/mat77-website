import type { Request, Response } from "express";
import { Router } from "express";
import { query } from "../db/pool.js";
import { asyncHandler, formatDuration, ok, parseDateRange, percentChange, previousRange } from "../lib/http.js";
import { requireAuth } from "../lib/middleware.js";

function mapInquiry(row: Record<string, unknown>) {
  const status = String(row.status);
  return {
    id: row.id,
    name: row.name,
    organisation: row.organisation,
    interest: row.interest,
    status: status === "in_review" ? "In review" : status.replace(/^\w/, (c) => c.toUpperCase()),
    statusKey: status,
    initials: row.initials,
    tone: row.tone,
    date: row.created_at,
  };
}

export const dashboardRouter = Router();
dashboardRouter.use(requireAuth);

dashboardRouter.get(
  "/overview",
  asyncHandler(async (req: Request, res: Response) => {
    const range = parseDateRange(req.query);
    const previous = previousRange(range.from, range.to);

    const [visitorsNow, visitorsPrev, inquiriesNow, inquiriesPrev, engagementNow, engagementPrev, conversionsNow, conversionsPrev, latest, topPages, sources, latestChats] =
      await Promise.all([
        countEvents(range.from, range.to),
        countEvents(previous.from, previous.to),
        countInquiries(range.from, range.to),
        countInquiries(previous.from, previous.to),
        avgEngagement(range.from, range.to),
        avgEngagement(previous.from, previous.to),
        conversionRate(range.from, range.to),
        conversionRate(previous.from, previous.to),
        query(`SELECT id, name, organisation, interest, status, initials, tone, created_at FROM inquiries ORDER BY created_at DESC LIMIT 4`),
        topPagesQuery(range.from, range.to, 4),
        sourceBreakdown(range.from, range.to),
        latestAssistantChats(),
      ]);

    const traffic = await trafficSeries(range.from, range.to);

    ok(res, {
      period: { from: range.from, to: range.to },
      metrics: [
        metric("Total visitors", visitorsNow, visitorsPrev, "vs. previous period"),
        metric("New inquiries", inquiriesNow, inquiriesPrev, "vs. previous period"),
        {
          label: "Avg. engagement",
          value: formatDuration(engagementNow),
          change: `${percentChange(engagementNow, engagementPrev)}%`,
          detail: "vs. previous period",
        },
        {
          label: "Conversion rate",
          value: `${conversionsNow.toFixed(1)}%`,
          change: `${percentChange(conversionsNow, conversionsPrev)}%`,
          detail: "vs. previous period",
        },
      ],
      traffic: {
        total: visitorsNow,
        change: `${percentChange(visitorsNow, visitorsPrev)}%`,
        series: traffic,
      },
      sources,
      latestInquiries: latest.rows.map(mapInquiry),
      latestAssistantChats: latestChats,
      topPages,
    });
  }),
);

function metric(label: string, current: number, previous: number, detail: string) {
  return {
    label,
    value: current.toLocaleString("en-US"),
    change: `${percentChange(current, previous)}%`,
    detail,
    raw: { current, previous },
  };
}

async function latestAssistantChats() {
  try {
    const result = await query(
      `SELECT id, preview, status, message_count, last_message_at FROM assistant_chats ORDER BY last_message_at DESC LIMIT 4`,
    );
    return result.rows.map((row) => ({
      id: row.id,
      preview: row.preview,
      status: String(row.status) === "in_review" ? "In review" : String(row.status).replace(/^\w/, (c) => c.toUpperCase()),
      messageCount: Number(row.message_count || 0),
      lastMessageAt: row.last_message_at,
    }));
  } catch {
    return [];
  }
}

async function countEvents(from: Date, to: Date) {
  const result = await query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM analytics_events WHERE occurred_at BETWEEN $1 AND $2`,
    [from.toISOString(), to.toISOString()],
  );
  return Number(result.rows[0].count);
}

async function countInquiries(from: Date, to: Date) {
  const result = await query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM inquiries WHERE created_at BETWEEN $1 AND $2`,
    [from.toISOString(), to.toISOString()],
  );
  return Number(result.rows[0].count);
}

async function avgEngagement(from: Date, to: Date) {
  const result = await query<{ avg: string | null }>(
    `SELECT AVG(duration_seconds)::text AS avg FROM analytics_events
     WHERE occurred_at BETWEEN $1 AND $2 AND duration_seconds IS NOT NULL`,
    [from.toISOString(), to.toISOString()],
  );
  return Number(result.rows[0].avg ?? 0);
}

async function conversionRate(from: Date, to: Date) {
  const visitors = await countEvents(from, to);
  const inquiries = await countInquiries(from, to);
  if (!visitors) return 0;
  return Number(((inquiries / visitors) * 100).toFixed(1));
}

async function trafficSeries(from: Date, to: Date) {
  const result = await query<{ day: string; count: string }>(
    `SELECT to_char(date_trunc('day', occurred_at AT TIME ZONE 'UTC'), 'YYYY-MM-DD') AS day, COUNT(*)::text AS count
     FROM analytics_events
     WHERE occurred_at BETWEEN $1 AND $2
     GROUP BY 1
     ORDER BY 1`,
    [from.toISOString(), to.toISOString()],
  );
  const byDay = new Map(result.rows.map((row) => [row.day, Number(row.count)]));
  const series: { date: string; visitors: number }[] = [];
  const cursor = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate()));
  const last = new Date(Date.UTC(to.getUTCFullYear(), to.getUTCMonth(), to.getUTCDate()));
  while (cursor.getTime() <= last.getTime()) {
    const date = cursor.toISOString().slice(0, 10);
    series.push({ date, visitors: byDay.get(date) ?? 0 });
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return series;
}

async function topPagesQuery(from: Date, to: Date, limit = 8) {
  const result = await query<{ path: string; page_title: string | null; count: string }>(
    `SELECT path, MAX(page_title) AS page_title, COUNT(*)::text AS count
     FROM analytics_events
     WHERE occurred_at BETWEEN $1 AND $2
     GROUP BY path
     ORDER BY COUNT(*) DESC
     LIMIT $3`,
    [from.toISOString(), to.toISOString(), limit],
  );
  return result.rows.map((row, index) => ({
    rank: String(index + 1).padStart(2, "0"),
    path: row.path,
    title: row.page_title ?? row.path,
    views: Number(row.count),
  }));
}

async function sourceBreakdown(from: Date, to: Date) {
  const result = await query<{ source: string; count: string }>(
    `SELECT source::text AS source, COUNT(*)::text AS count
     FROM analytics_events
     WHERE occurred_at BETWEEN $1 AND $2
     GROUP BY source`,
    [from.toISOString(), to.toISOString()],
  );
  const total = result.rows.reduce((sum, row) => sum + Number(row.count), 0) || 1;
  const labels: Record<string, string> = {
    direct: "Direct",
    organic: "Organic search",
    social: "Social",
    referral: "Referral",
  };
  return result.rows
    .map((row) => ({
      key: row.source,
      label: labels[row.source] ?? row.source,
      count: Number(row.count),
      percent: Number(((Number(row.count) / total) * 100).toFixed(0)),
    }))
    .sort((a, b) => b.count - a.count);
}

export { topPagesQuery, sourceBreakdown, trafficSeries, countEvents, conversionRate, avgEngagement };
