import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";

import { getDbPool } from "./config/database.js";
import { env } from "./config/env.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { asyncHandler } from "./utils/async-handler.js";
import { authRoutes } from "./modules/auth/auth.routes.js";
import { taskRoutes } from "./modules/tasks/task.routes.js";

export const app = express();

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.clientUrls.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
    credentials: true
  })
);
app.use(express.json());
app.use(cookieParser());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get(
  "/health/db",
  asyncHandler(async (_req, res) => {
    const pool = await getDbPool();
    await pool.request().query("SELECT 1 AS ok");

    res.json({ status: "ok" });
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use(notFoundMiddleware);
app.use(errorMiddleware);
