import type { NextFunction, Request, Response } from "express";

import { HttpError } from "../utils/http-error.js";
import { env } from "../config/env.js";

export function errorMiddleware(
  error: Error | HttpError,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  const statusCode = error instanceof HttpError ? error.statusCode : 500;
  const response: { message: string; details?: unknown; stack?: string } = {
    message: error.message || "Unexpected server error"
  };

  if (error instanceof HttpError && error.details) {
    response.details = error.details;
  }

  if (env.nodeEnv !== "production" && error.stack) {
    response.stack = error.stack;
  }

  res.status(statusCode).json(response);
}
