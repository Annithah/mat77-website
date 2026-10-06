import { Router } from "express";
import { authRouter } from "./modules/auth.js";
import { usersRouter } from "./modules/users.js";
import { inquiriesRouter } from "./modules/inquiries.js";
import { dashboardRouter } from "./modules/dashboard.js";
import { analyticsRouter } from "./modules/analytics.js";
import { contentRouter } from "./modules/content.js";
import { partnersRouter } from "./modules/partners.js";
import { universitiesRouter } from "./modules/universities.js";
import { notificationsRouter } from "./modules/notifications.js";
import { settingsRouter } from "./modules/settings.js";
import { publicRouter } from "./modules/public.js";
import { reportsRouter } from "./modules/reports.js";
import { searchRouter } from "./modules/search.js";
import { assistantChatsRouter } from "./modules/assistantChats.js";
import { mediaRouter } from "./modules/media.js";

export const apiRouter = Router();

apiRouter.get("/", (_req, res) => {
  res.json({
    success: true,
    data: {
      name: "MAT77 Ltd. API",
      version: "1.0.0",
      resources: {
        public: "/api/public",
        auth: "/api/auth",
        dashboard: "/api/dashboard",
        inquiries: "/api/inquiries",
        content: "/api/content",
        partners: "/api/partners",
        universities: "/api/universities",
        analytics: "/api/analytics",
        users: "/api/users",
        notifications: "/api/notifications",
        settings: "/api/settings",
        reports: "/api/reports",
        media: "/api/media",
        search: "/api/search",
        assistant: "/api/public/assistant",
        assistantChats: "/api/assistant-chats",
      },
    },
  });
});

apiRouter.use("/public", publicRouter);
apiRouter.use("/auth", authRouter);
apiRouter.use("/dashboard", dashboardRouter);
apiRouter.use("/inquiries", inquiriesRouter);
apiRouter.use("/content", contentRouter);
apiRouter.use("/partners", partnersRouter);
apiRouter.use("/universities", universitiesRouter);
apiRouter.use("/analytics", analyticsRouter);
apiRouter.use("/users", usersRouter);
apiRouter.use("/notifications", notificationsRouter);
apiRouter.use("/settings", settingsRouter);
apiRouter.use("/reports", reportsRouter);
apiRouter.use("/search", searchRouter);
apiRouter.use("/assistant-chats", assistantChatsRouter);
apiRouter.use("/media", mediaRouter);
