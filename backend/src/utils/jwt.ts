import jwt from "jsonwebtoken";
import type { SignOptions } from "jsonwebtoken";

import { env } from "../config/env.js";
import type { AuthUser } from "../modules/auth/auth.types.js";

type JwtPayload = {
  sub: string;
  name: string;
  email: string;
};

export function signAuthToken(user: AuthUser): string {
  const options: SignOptions = {
    expiresIn: env.jwtExpiresIn as SignOptions["expiresIn"],
    subject: String(user.id)
  };

  return jwt.sign(
    {
      name: user.name,
      email: user.email
    },
    env.jwtSecret,
    options
  );
}

export function verifyAuthToken(token: string): AuthUser {
  const payload = jwt.verify(token, env.jwtSecret) as JwtPayload;
  const id = Number(payload.sub);

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid token subject");
  }

  return {
    id,
    name: payload.name,
    email: payload.email
  };
}
