import type { Request, Response } from "express";
import { Router } from "express";
import { query } from "../db/pool.js";
import { asyncHandler, ok } from "../lib/http.js";
import { requireAuth } from "../lib/middleware.js";

export const searchRouter = Router();
searchRouter.use(requireAuth);

searchRouter.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    if (!q) {
      ok(res, { inquiries: [], universities: [], pages: [], users: [], assistantChats: [] });
      return;
    }
    const like = `%${q}%`;
    const [inquiries, universities, pages, users, assistantChats] = await Promise.all([
      query(
        `SELECT id, name, organisation, interest, status FROM inquiries
         WHERE name ILIKE $1 OR organisation ILIKE $1 OR interest ILIKE $1
         ORDER BY created_at DESC LIMIT 8`,
        [like],
      ),
      query(
        `SELECT id, name, country, partnership_status FROM universities
         WHERE name ILIKE $1 OR country ILIKE $1
         ORDER BY name ASC LIMIT 8`,
        [like],
      ),
      query(
        `SELECT slug, title FROM website_pages
         WHERE title ILIKE $1 OR headline ILIKE $1 OR body ILIKE $1
         LIMIT 8`,
        [like],
      ),
      query(
        `SELECT id, full_name, email, role FROM users
         WHERE full_name ILIKE $1 OR email ILIKE $1
         LIMIT 8`,
        [like],
      ),
      query(
        `SELECT id, preview FROM assistant_chats
         WHERE preview ILIKE $1 OR COALESCE(notes,'') ILIKE $1
         ORDER BY last_message_at DESC LIMIT 8`,
        [like],
      ).catch(() => ({ rows: [] })),
    ]);

    ok(res, {
      inquiries: inquiries.rows,
      universities: universities.rows,
      pages: pages.rows,
      users: users.rows.map((row) => ({
        id: row.id,
        fullName: row.full_name,
        email: row.email,
        role: row.role,
      })),
      assistantChats: assistantChats.rows,
    });
  }),
);
