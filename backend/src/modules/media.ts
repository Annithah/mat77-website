import fs from "fs";
import path from "path";
import crypto from "node:crypto";
import { fileURLToPath } from "url";
import type { Request, Response } from "express";
import { Router } from "express";
import multer from "multer";
import { query } from "../db/pool.js";
import { badRequest, notFound } from "../lib/errors.js";
import { asyncHandler, created, ok } from "../lib/http.js";
import { requireAuth, requireRole } from "../lib/middleware.js";

const here = path.dirname(fileURLToPath(import.meta.url));
export const uploadDir = path.resolve(here, "../../uploads");

if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const allowed = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname || "").toLowerCase() || mimeExt(file.mimetype);
      cb(null, `${crypto.randomUUID()}${ext}`);
    },
  }),
  limits: { fileSize: 80 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!allowed.has(file.mimetype)) {
      cb(new Error("Use a JPG, PNG, WEBP, GIF, SVG, MP4 or WEBM file"));
      return;
    }
    cb(null, true);
  },
});

function mimeExt(mime: string) {
  if (mime === "image/jpeg") return ".jpg";
  if (mime === "image/png") return ".png";
  if (mime === "image/webp") return ".webp";
  if (mime === "image/gif") return ".gif";
  if (mime === "image/svg+xml") return ".svg";
  if (mime === "video/webm") return ".webm";
  if (mime === "video/quicktime") return ".mov";
  return ".mp4";
}

function kindFromMime(mime: string) {
  return mime.startsWith("video/") ? "video" : "image";
}

function mapMedia(row: Record<string, unknown>) {
  return {
    id: row.id,
    filename: row.filename,
    originalName: row.original_name,
    mimeType: row.mime_type,
    kind: row.kind,
    url: row.url,
    sizeBytes: row.size_bytes,
    createdAt: row.created_at,
  };
}

export const mediaRouter = Router();
mediaRouter.use(requireAuth);

mediaRouter.get(
  "/",
  asyncHandler(async (_req: Request, res: Response) => {
    const result = await query(`SELECT * FROM media_assets ORDER BY created_at DESC LIMIT 200`);
    ok(res, result.rows.map(mapMedia));
  }),
);

mediaRouter.post(
  "/",
  requireRole("administrator", "editor"),
  (req, res, next) => {
    upload.single("file")(req, res, (error) => {
      if (!error) {
        next();
        return;
      }
      next(badRequest(error instanceof Error ? error.message : "Upload failed"));
    });
  },
  asyncHandler(async (req: Request, res: Response) => {
    const file = req.file;
    if (!file) throw badRequest("Choose an image or video to upload");
    const url = `/uploads/${file.filename}`;
    const result = await query(
      `INSERT INTO media_assets (filename, original_name, mime_type, kind, url, size_bytes, created_by)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING *`,
      [file.filename, file.originalname, file.mimetype, kindFromMime(file.mimetype), url, file.size, req.user!.id],
    );
    created(res, mapMedia(result.rows[0]));
  }),
);

mediaRouter.delete(
  "/:id",
  requireRole("administrator", "editor"),
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query(`DELETE FROM media_assets WHERE id = $1 RETURNING filename`, [req.params.id]);
    if (!result.rowCount) throw notFound("Media not found");
    const filename = String(result.rows[0].filename);
    const filePath = path.join(uploadDir, filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    ok(res, { deleted: true });
  }),
);
