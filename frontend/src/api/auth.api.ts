import { apiClient } from "./client";
import type { AuthUser } from "../types/auth";

type AuthResponse = {
  data: {
    user: AuthUser;
  };
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export async function register(payload: RegisterPayload): Promise<AuthUser> {
  const response = await apiClient.post<AuthResponse>("/auth/register", payload);
  return response.data.data.user;
}

export async function login(payload: LoginPayload): Promise<AuthUser> {
  const response = await apiClient.post<AuthResponse>("/auth/login", payload);
  return response.data.data.user;
}

export async function getMe(): Promise<AuthUser> {
  const response = await apiClient.get<AuthResponse>("/auth/me");
  return response.data.data.user;
}

export async function logout(): Promise<void> {
  await apiClient.post("/auth/logout");
}
