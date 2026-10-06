import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import { config } from "./config.js";
import { apiRouter } from "./routes.js";
import { errorHandler } from "./lib/middleware.js";
import { query } from "./db/pool.js";
import { uploadDir } from "./modules/media.js";
import fs from "fs";
import path from "path";

export function createApp() {
  const app = express();
  app.set("trust proxy", 1);
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginResourcePolicy: { policy: "cross-origin" },
    }),
  );
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || config.corsOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error("Origin not allowed by CORS"));
      },
      credentials: true,
    }),
  );
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());
  app.use(morgan(config.isProd ? "combined" : "dev"));

  app.use(
    "/api",
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 400,
      standardHeaders: true,
      legacyHeaders: false,
    }),
  );
  app.use(
    ["/api/auth/login", "/api/public/inquiries"],
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 20,
      standardHeaders: true,
      legacyHeaders: false,
      message: { success: false, error: { code: "RATE_LIMITED", message: "Too many attempts. Please wait and try again." } },
    }),
  );
  app.use(
    "/api/public/assistant",
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 90,
      standardHeaders: true,
      legacyHeaders: false,
      message: { success: false, error: { code: "RATE_LIMITED", message: "Too many questions right now. Please wait a few minutes." } },
    }),
  );

  app.get("/health", async (_req, res) => {
    try {
      await query("SELECT 1");
      const counts = await query(
        `SELECT
           (SELECT COUNT(*)::int FROM services) AS services,
           (SELECT COUNT(*)::int FROM offices) AS offices,
           (SELECT COUNT(*)::int FROM website_pages) AS pages,
           (SELECT COUNT(*)::int FROM gateway_items) AS gateway`,
      );
      res.json({
        success: true,
        data: {
          status: "ok",
          service: "mat77-backend",
          time: new Date().toISOString(),
          counts: counts.rows[0],
        },
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Database unavailable";
      res.status(503).json({
        success: false,
        data: {
          status: "degraded",
          service: "mat77-backend",
          time: new Date().toISOString(),
          database: message,
        },
      });
    }
  });

  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
  app.use(
    "/uploads",
    (_req, res, next) => {
      res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
      next();
    },
    express.static(uploadDir),
  );

  app.use("/api", apiRouter);

  const indexFile = path.join(config.frontendDir, "index.html");
  if (fs.existsSync(indexFile)) {
    app.use(express.static(config.frontendDir));
    app.get("*", (req, res) => {
      if (req.path.startsWith("/api") || req.path.startsWith("/uploads") || req.path === "/health") {
        res.status(404).json({
          success: false,
          error: { code: "NOT_FOUND", message: "This endpoint does not exist" },
        });
        return;
      }
      res.sendFile(indexFile);
    });
  } else {
    app.use((_req, res) => {
      res.status(404).json({
        success: false,
        error: { code: "NOT_FOUND", message: "This endpoint does not exist" },
      });
    });
  }

  app.use(errorHandler);
  return app;
}
