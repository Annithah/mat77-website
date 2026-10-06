import type { NextFunction, Request, Response } from "express";
import { ZodError, type ZodSchema } from "zod";
import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { HttpError, forbidden, unauthorized } from "./errors.js";
import { query } from "../db/pool.js";

export type AuthUser = {
  id: string;
  email: string;
  fullName: string;
  initials: string;
  role: "administrator" | "editor" | "viewer";
  status: "active" | "invited" | "suspended";
  jobTitle: string;
};

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

export function validate(schema: ZodSchema, source: "body" | "query" | "params" = "body") {
  return (req: Request, _res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req[source]);
    if (!parsed.success) {
      next(parsed.error);
      return;
    }
    req[source] = parsed.data as never;
    next();
  };
}

function readToken(req: Request) {
  const header = req.headers.authorization;
  if (header?.startsWith("Bearer ")) return header.slice(7);
  const cookie = req.cookies?.[config.cookie.name];
  if (typeof cookie === "string" && cookie.length > 0) return cookie;
  return null;
}

export async function requireAuth(req: Request, _res: Response, next: NextFunction) {
  try {
    const token = readToken(req);
    if (!token) throw unauthorized();

    const payload = jwt.verify(token, config.jwt.accessSecret) as { sub: string; typ?: string };
    if (payload.typ && payload.typ !== "access") throw unauthorized("Invalid token type");

    const result = await query<{
      id: string;
      email: string;
      full_name: string;
      initials: string;
      role: AuthUser["role"];
      status: AuthUser["status"];
      job_title: string;
    }>(
      `SELECT id, email, full_name, initials, role, status, job_title
       FROM users WHERE id = $1`,
      [payload.sub],
    );

    const user = result.rows[0];
    if (!user) throw unauthorized("Account no longer exists");
    if (user.status !== "active") throw forbidden("This account is not active");

    req.user = {
      id: user.id,
      email: user.email,
      fullName: user.full_name,
      initials: user.initials,
      role: user.role,
      status: user.status,
      jobTitle: user.job_title,
    };
    next();
  } catch (error) {
    if (error instanceof HttpError) {
      next(error);
      return;
    }
    next(unauthorized("Session expired. Please sign in again."));
  }
}

export function requireRole(...roles: AuthUser["role"][]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      next(unauthorized());
      return;
    }
    if (!roles.includes(req.user.role)) {
      next(forbidden());
      return;
    }
    next();
  };
}

export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (error instanceof ZodError) {
    return res.status(422).json({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Some fields are invalid",
        details: error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
    });
  }

  if (error instanceof HttpError) {
    return res.status(error.status).json({
      success: false,
      error: {
        code: error.code,
        message: error.message,
        details: error.details ?? null,
      },
    });
  }

  console.error(error);
  return res.status(500).json({
    success: false,
    error: {
      code: "INTERNAL_ERROR",
      message: "Something went wrong. Please try again.",
    },
  });
}
