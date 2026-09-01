import * as userRepository from "../../repositories/user.repository.js";
import { HttpError } from "../../utils/http-error.js";
import { signAuthToken } from "../../utils/jwt.js";
import { hashPassword, verifyPassword } from "../../utils/password.js";
import type { LoginInput, RegisterInput } from "../../validations/auth.schema.js";
import type { AuthUser } from "./auth.types.js";

type AuthResult = {
  user: AuthUser;
  token: string;
};

export async function register(input: RegisterInput): Promise<AuthResult> {
  const existingUser = await userRepository.findUserByEmail(input.email);

  if (existingUser) {
    throw new HttpError(409, "Email is already registered");
  }

  const passwordHash = await hashPassword(input.password);
  const user = await userRepository.createUser({
    name: input.name,
    email: input.email,
    passwordHash
  });

  return {
    user,
    token: signAuthToken(user)
  };
}

export async function login(input: LoginInput): Promise<AuthResult> {
  const userRecord = await userRepository.findUserByEmail(input.email);

  if (!userRecord) {
    throw new HttpError(401, "Invalid email or password");
  }

  const passwordMatches = await verifyPassword(input.password, userRecord.passwordHash);

  if (!passwordMatches) {
    throw new HttpError(401, "Invalid email or password");
  }

  const user = {
    id: userRecord.id,
    name: userRecord.name,
    email: userRecord.email
  };

  return {
    user,
    token: signAuthToken(user)
  };
}
