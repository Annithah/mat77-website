import type { Request, Response } from "express";
import { Router } from "express";
import { query } from "../db/pool.js";
import { badRequest } from "../lib/errors.js";
import { asyncHandler, formatDuration, parseDateRange, percentChange, previousRange } from "../lib/http.js";
import { requireAuth } from "../lib/middleware.js";
import { toCsv, toExcelXml, toPdf, toWordHtml, type ReportDocument } from "../lib/reportFormats.js";
import { avgEngagement, conversionRate, countEvents, sourceBreakdown, topPagesQuery, trafficSeries } from "./dashboard.js";

const kinds = ["daily", "performance", "inquiries", "traffic", "universities"] as const;
const formats = ["csv", "xls", "doc", "pdf"] as const;

export const reportsRouter = Router();
reportsRouter.use(requireAuth);

reportsRouter.get(
  "/:kind.:format",
  asyncHandler(async (req: Request, res: Response) => {
    const kind = String(req.params.kind || "");
    const format = String(req.params.format || "");
    if (!kinds.includes(kind as (typeof kinds)[number])) throw badRequest("Choose daily, performance, inquiries, traffic or universities.");
    if (!formats.includes(format as (typeof formats)[number])) throw badRequest("Choose pdf, doc, csv or xls.");

    const doc = await buildReport(kind, req);
    sendReport(res, doc, format, kind);
  }),
);

reportsRouter.get(
  "/performance.csv",
  asyncHandler(async (req: Request, res: Response) => {
    const doc = await buildReport("performance", req);
    sendReport(res, doc, "csv", "performance");
  }),
);

async function buildReport(kind: string, req: Request): Promise<ReportDocument> {
    const range = parseDateRange(req.query);
    const period = `${formatDay(range.from)} to ${formatDay(range.to)}`;
    const generatedAt = formatWhen(new Date());
    const brand = { company: "MAT77 Corporate Group", motto: "Local offices. International reach." };

  if (kind === "inquiries") {
    const result = await query(
      `SELECT name, email, organisation, interest, status, source, created_at
       FROM inquiries WHERE created_at BETWEEN $1 AND $2 ORDER BY created_at DESC`,
      [range.from.toISOString(), range.to.toISOString()],
    );
    return {
      title: "Inquiries report",
      period,
      generatedAt,
      ...brand,
      tables: [
        {
          title: "Inquiries",
          headers: ["Name", "Email", "Organisation", "Interest", "Status", "Source", "Received"],
          rows: result.rows.map((row) => [
            row.name,
            row.email,
            row.organisation,
            row.interest,
            prettyStatus(row.status),
            row.source,
            formatWhen(row.created_at),
          ]),
        },
      ],
    };
  }

  if (kind === "universities") {
    const result = await query(
      `SELECT name, country, city, partnership_status, programs_count, students_placed, contact_name, contact_email
       FROM universities ORDER BY name`,
    );
    return {
      title: "Universities report",
      period,
      generatedAt,
      ...brand,
      tables: [
        {
          title: "University partners",
          headers: ["Name", "Country", "City", "Status", "Programs", "Students placed", "Contact", "Email"],
          rows: result.rows.map((row) => [
            row.name,
            row.country,
            row.city,
            prettyStatus(row.partnership_status),
            row.programs_count,
            row.students_placed,
            row.contact_name,
            row.contact_email,
          ]),
        },
      ],
    };
  }

  const previous = previousRange(range.from, range.to);
  const [visitors, prevVisitors, inquiriesNow, inquiriesPrev, engagement, conversion, series, sources, pages, latest] =
    await Promise.all([
      countEvents(range.from, range.to),
      countEvents(previous.from, previous.to),
      countInquiries(range.from, range.to),
      countInquiries(previous.from, previous.to),
      avgEngagement(range.from, range.to),
      conversionRate(range.from, range.to),
      trafficSeries(range.from, range.to),
      sourceBreakdown(range.from, range.to),
      topPagesQuery(range.from, range.to, 12),
      query(
        `SELECT name, organisation, interest, status, created_at FROM inquiries
         WHERE created_at BETWEEN $1 AND $2 ORDER BY created_at DESC LIMIT 20`,
        [range.from.toISOString(), range.to.toISOString()],
      ),
    ]);

  const summary = {
    title: "Summary",
    headers: ["Metric", "Value", "Change"],
    rows: [
      ["Total visitors", visitors, `${percentChange(visitors, prevVisitors)}%`],
      ["New inquiries", inquiriesNow, `${percentChange(inquiriesNow, inquiriesPrev)}%`],
      ["Average engagement", formatDuration(engagement), ""],
      ["Conversion rate", `${conversion.toFixed(1)}%`, ""],
    ],
  };

  if (kind === "traffic") {
    return {
      title: "Traffic report",
      period,
      generatedAt,
      ...brand,
      tables: [
        summary,
        { title: "Daily visitors", headers: ["Date", "Visitors"], rows: series.map((row) => [row.date, row.visitors]) },
        { title: "Sources", headers: ["Source", "Visits", "Share"], rows: sources.map((row) => [row.label, row.count, `${row.percent}%`]) },
        { title: "Top pages", headers: ["Page", "Path", "Views"], rows: pages.map((row) => [row.title, row.path, row.views]) },
      ],
    };
  }

  const title = kind === "daily" ? "Daily report" : "Performance report";
  return {
    title,
    period,
    generatedAt,
    ...brand,
    tables: [
      summary,
      { title: "Top pages", headers: ["Page", "Path", "Views"], rows: pages.map((row) => [row.title, row.path, row.views]) },
      { title: "Sources", headers: ["Source", "Visits", "Share"], rows: sources.map((row) => [row.label, row.count, `${row.percent}%`]) },
      {
        title: "Recent inquiries",
        headers: ["Name", "Organisation", "Interest", "Status", "Received"],
        rows: latest.rows.map((row) => [
          row.name,
          row.organisation,
          row.interest,
          prettyStatus(row.status),
          formatWhen(row.created_at),
        ]),
      },
    ],
  };
}

function sendReport(res: Response, doc: ReportDocument, format: string, kind: string) {
  const stamp = isoDate(new Date());
  if (format === "csv") {
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename=mat77-${kind}-${stamp}.csv`);
    res.send(toCsv(doc));
    return;
  }
  if (format === "xls") {
    res.setHeader("Content-Type", "application/vnd.ms-excel");
    res.setHeader("Content-Disposition", `attachment; filename=mat77-${kind}-${stamp}.xls`);
    res.send(toExcelXml(doc));
    return;
  }
  if (format === "doc") {
    res.setHeader("Content-Type", "application/msword");
    res.setHeader("Content-Disposition", `attachment; filename=mat77-${kind}-${stamp}.doc`);
    res.send(toWordHtml(doc));
    return;
  }
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=mat77-${kind}-${stamp}.pdf`);
  res.send(toPdf(doc));
}

async function countInquiries(from: Date, to: Date) {
  const result = await query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM inquiries WHERE created_at BETWEEN $1 AND $2`,
    [from.toISOString(), to.toISOString()],
  );
  return Number(result.rows[0].count);
}

function isoDate(value: Date) {
  return value.toISOString().slice(0, 10);
}

function formatDay(value: Date) {
  return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(value);
}

function formatWhen(value: Date | string | unknown) {
  const date = new Date(String(value ?? ""));
  if (Number.isNaN(date.getTime())) return String(value ?? "");
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function prettyStatus(value: unknown) {
  const text = String(value ?? "").replace(/_/g, " ").trim();
  return text ? text.replace(/^\w/, (letter) => letter.toUpperCase()) : "";
}
