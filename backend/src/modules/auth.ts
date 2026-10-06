import type { Request, Response } from "express";
import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { z } from "zod";
import { config } from "../config.js";
import { query } from "../db/pool.js";
import { writeAudit } from "../db/audit.js";
import { unauthorized, notFound, badRequest } from "../lib/errors.js";
import { asyncHandler, created, ok } from "../lib/http.js";
import { requireAuth, validate, type AuthUser } from "../lib/middleware.js";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(8),
  newPassword: z.string().min(8).max(72),
});

const profileSchema = z.object({
  fullName: z.string().min(2).max(255).optional(),
  jobTitle: z.string().min(2).max(120).optional(),
});

function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function signAccess(userId: string) {
  return jwt.sign({ sub: userId, typ: "access" }, config.jwt.accessSecret, {
    expiresIn: config.jwt.accessExpires as jwt.SignOptions["expiresIn"],
  });
}

function signRefresh(userId: string) {
  return jwt.sign({ sub: userId, typ: "refresh" }, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpires as jwt.SignOptions["expiresIn"],
  });
}

function setRefreshCookie(res: Response, token: string) {
  res.cookie(config.cookie.name, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: config.cookie.secure,
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

type UserRow = {
  id: string;
  email: string;
  password_hash?: string;
  full_name: string;
  initials: string;
  role: AuthUser["role"];
  status: AuthUser["status"];
  job_title: string;
  last_login_at?: Date | string | null;
  created_at?: Date | string;
};

function publicUser(user: UserRow) {
  return {
    id: user.id,
    email: user.email,
    fullName: user.full_name,
    initials: user.initials,
    role: user.role,
    status: user.status,
    jobTitle: user.job_title,
    lastLoginAt: user.last_login_at ?? null,
    createdAt: user.created_at ?? undefined,
  };
}

async function persistRefresh(userId: string, token: string) {
  const decoded = jwt.decode(token) as { exp?: number };
  const expiresAt = decoded?.exp ? new Date(decoded.exp * 1000) : new Date(Date.now() + 7 * 86400000);
  await query(
    `INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES ($1, $2, $3)`,
    [userId, hashToken(token), expiresAt.toISOString()],
  );
}

export const authRouter = Router();

authRouter.post(
  "/login",
  validate(loginSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body as z.infer<typeof loginSchema>;
    const result = await query<UserRow & { password_hash: string }>(
      `SELECT id, email, password_hash, full_name, initials, role, status, job_title, last_login_at
       FROM users WHERE lower(email) = lower($1)`,
      [email],
    );
    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      throw unauthorized("Invalid email or password");
    }
    if (user.status !== "active") {
      throw unauthorized("This account is not active yet");
    }

    await query(`UPDATE users SET last_login_at = NOW() WHERE id = $1`, [user.id]);
    const accessToken = signAccess(user.id);
    const refreshToken = signRefresh(user.id);
    await persistRefresh(user.id, refreshToken);
    setRefreshCookie(res, refreshToken);
    await writeAudit({ req, action: "auth.login", entityType: "user", entityId: user.id });

    ok(res, {
      user: publicUser(user),
      accessToken,
      refreshToken,
      expiresIn: config.jwt.accessExpires,
    });
  }),
);

authRouter.post(
  "/refresh",
  asyncHandler(async (req: Request, res: Response) => {
    const token =
      (typeof req.body?.refreshToken === "string" && req.body.refreshToken) ||
      req.cookies?.[config.cookie.name];
    if (!token) throw unauthorized("Refresh token missing");

    let payload: { sub: string; typ?: string };
    try {
      payload = jwt.verify(token, config.jwt.refreshSecret) as { sub: string; typ?: string };
    } catch {
      throw unauthorized("Refresh token is invalid");
    }
    if (payload.typ && payload.typ !== "refresh") throw unauthorized("Invalid token type");

    const stored = await query(
      `SELECT id, user_id, revoked_at, expires_at FROM refresh_tokens WHERE token_hash = $1`,
      [hashToken(token)],
    );
    const row = stored.rows[0];
    if (!row || row.revoked_at || new Date(row.expires_at) < new Date()) {
      throw unauthorized("Refresh token is no longer valid");
    }

    await query(`UPDATE refresh_tokens SET revoked_at = NOW() WHERE id = $1`, [row.id]);
    const accessToken = signAccess(payload.sub);
    const refreshToken = signRefresh(payload.sub);
    await persistRefresh(payload.sub, refreshToken);
    setRefreshCookie(res, refreshToken);
    ok(res, { accessToken, refreshToken, expiresIn: config.jwt.accessExpires });
  }),
);

authRouter.post(
  "/logout",
  asyncHandler(async (req: Request, res: Response) => {
    const token =
      (typeof req.body?.refreshToken === "string" && req.body.refreshToken) ||
      req.cookies?.[config.cookie.name];
    if (token) {
      await query(`UPDATE refresh_tokens SET revoked_at = NOW() WHERE token_hash = $1 AND revoked_at IS NULL`, [
        hashToken(token),
      ]);
    }
    res.clearCookie(config.cookie.name, { path: "/" });
    ok(res, { loggedOut: true });
  }),
);

authRouter.get(
  "/me",
  requireAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const result = await query<UserRow>(
      `SELECT id, email, full_name, initials, role, status, job_title, last_login_at, created_at
       FROM users WHERE id = $1`,
      [req.user!.id],
    );
    ok(res, publicUser(result.rows[0]));
  }),
);

authRouter.patch(
  "/me",
  requireAuth,
  validate(profileSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof profileSchema>;
    const result = await query<UserRow>(
      `UPDATE users
       SET full_name = COALESCE($2, full_name),
           job_title = COALESCE($3, job_title),
           initials = CASE WHEN $2 IS NULL THEN initials ELSE $4 END
       WHERE id = $1
       RETURNING id, email, full_name, initials, role, status, job_title, last_login_at, created_at`,
      [
        req.user!.id,
        body.fullName ?? null,
        body.jobTitle ?? null,
        body.fullName
          ? body.fullName
              .trim()
              .split(/\s+/)
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()
          : null,
      ],
    );
    ok(res, publicUser(result.rows[0]));
  }),
);

authRouter.post(
  "/change-password",
  requireAuth,
  validate(passwordSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const { currentPassword, newPassword } = req.body as z.infer<typeof passwordSchema>;
    const result = await query(`SELECT password_hash FROM users WHERE id = $1`, [req.user!.id]);
    const user = result.rows[0];
    if (!user) throw notFound("Account not found");
    if (!(await bcrypt.compare(currentPassword, user.password_hash))) {
      throw badRequest("Current password is incorrect");
    }
    const hash = await bcrypt.hash(newPassword, 12);
    await query(`UPDATE users SET password_hash = $2 WHERE id = $1`, [req.user!.id, hash]);
    await query(`UPDATE refresh_tokens SET revoked_at = NOW() WHERE user_id = $1 AND revoked_at IS NULL`, [
      req.user!.id,
    ]);
    await writeAudit({ req, action: "auth.password_changed", entityType: "user", entityId: req.user!.id });
    ok(res, { updated: true });
  }),
);
