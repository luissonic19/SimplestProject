import type { NextFunction, Request, Response } from "express";

import { AUTH_COOKIE_NAME } from "../config/auth.js";
import * as userRepository from "../repositories/user.repository.js";
import { HttpError } from "../utils/http-error.js";
import { verifyAuthToken } from "../utils/jwt.js";

function getTokenFromRequest(req: Request): string | null {
  const cookieToken = req.cookies?.[AUTH_COOKIE_NAME];

  if (typeof cookieToken === "string" && cookieToken.trim()) {
    return cookieToken;
  }

  const authorization = req.header("authorization");

  if (!authorization) {
    return null;
  }

  const [scheme, token] = authorization.split(" ");

  if (scheme?.toLowerCase() !== "bearer" || !token) {
    return null;
  }

  return token;
}

export async function authMiddleware(req: Request, _res: Response, next: NextFunction) {
  try {
    const token = getTokenFromRequest(req);

    if (!token) {
      throw new HttpError(401, "Authentication token is required");
    }

    const tokenUser = verifyAuthToken(token);
    const user = await userRepository.findUserById(tokenUser.id);

    if (!user) {
      throw new HttpError(401, "Authenticated user no longer exists");
    }

    req.user = user;
    return next();
  } catch (error) {
    if (error instanceof HttpError) {
      return next(error);
    }

    return next(new HttpError(401, "Invalid or expired authentication token"));
  }
}
