export type AuthUser = {
  id: number;
  name: string;
  email: string;
};

export type UserRecord = AuthUser & {
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date | null;
};
