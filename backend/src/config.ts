import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const here = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(here, "../.env"), override: false });

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function listenPort(): number | string {
  const raw = process.env.PORT;
  if (!raw) return 4000;
  if (Number.isNaN(Number(raw))) return raw;
  return Number(raw);
}

function envText(name: string, fallback: string): string {
  return (process.env[name] ?? fallback).trim();
}

export const db = {
  host: envText("DB_HOST", "localhost"),
  port: Number(envText("DB_PORT", "5432")),
  user: envText("DB_USER", "postgres"),
  password: envText("DB_PASSWORD", ""),
  database: envText("DB_NAME", "mat77"),
  ssl: envText("DB_SSL", "false") === "true",
};

function databaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;

  const user = encodeURIComponent(db.user);
  const password = encodeURIComponent(db.password);
  const name = db.database;
  const host = db.host;
  const port = String(db.port);

  if (host.startsWith("/")) {
    return `postgres://${user}:${password}@/${name}?host=${encodeURIComponent(host)}`;
  }

  return `postgres://${user}:${password}@${host}:${port}/${name}`;
}

export const config = {
  env: process.env.NODE_ENV ?? "development",
  isProd: (process.env.NODE_ENV ?? "development") === "production",
  port: listenPort(),
  databaseUrl: databaseUrl(),
  dbSsl: process.env.DB_SSL === "true",
  frontendDir: process.env.FRONTEND_DIR
    ? path.resolve(process.env.FRONTEND_DIR)
    : path.resolve(here, "../public"),
  jwt: {
    accessSecret: required("JWT_ACCESS_SECRET", "dev_access_secret_change_me_please_32chars"),
    refreshSecret: required("JWT_REFRESH_SECRET", "dev_refresh_secret_change_me_please_32chars"),
    accessExpires: process.env.JWT_ACCESS_EXPIRES ?? "15m",
    refreshExpires: process.env.JWT_REFRESH_EXPIRES ?? "7d",
  },
  corsOrigins: (process.env.CORS_ORIGINS ?? "http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000,http://127.0.0.1:3000")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  cookie: {
    name: process.env.COOKIE_NAME ?? "mat77_session",
    secure: process.env.COOKIE_SECURE === "true",
  },
  seed: {
    adminEmail: process.env.SEED_ADMIN_EMAIL ?? "admin@mat77.com",
    adminPassword: process.env.SEED_ADMIN_PASSWORD ?? "ChangeMe123!",
    adminName: process.env.SEED_ADMIN_NAME ?? "M@77 Admin",
  },
  gemini: {
    apiKey: (process.env.GEMINI_API_KEY ?? "").trim(),
    model: envText("GEMINI_MODEL", "gemini-3.5-flash-lite"),
  },
};
