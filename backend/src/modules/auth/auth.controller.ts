import type { Request, Response } from "express";

import { AUTH_COOKIE_NAME } from "../../config/auth.js";
import { env } from "../../config/env.js";
import * as authService from "./auth.service.js";

const ONE_DAY_IN_MS = 24 * 60 * 60 * 1000;

function setAuthCookie(res: Response, token: string): void {
  res.cookie(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "lax",
    maxAge: ONE_DAY_IN_MS
  });
}

function clearAuthCookie(res: Response): void {
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "lax"
  });
}

export async function register(req: Request, res: Response): Promise<void> {
  const result = await authService.register(req.body);

  setAuthCookie(res, result.token);
  res.status(201).json({ data: { user: result.user } });
}

export async function login(req: Request, res: Response): Promise<void> {
  const result = await authService.login(req.body);

  setAuthCookie(res, result.token);
  res.json({ data: { user: result.user } });
}

export async function me(req: Request, res: Response): Promise<void> {
  res.json({ data: { user: req.user } });
}

export async function logout(_req: Request, res: Response): Promise<void> {
  clearAuthCookie(res);
  res.status(204).send();
}
