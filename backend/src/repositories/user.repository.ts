import sql from "mssql/msnodesqlv8.js";

import { getDbPool } from "../config/database.js";
import type { AuthUser, UserRecord } from "../modules/auth/auth.types.js";

type UserRow = {
  Id: number;
  Name: string;
  Email: string;
  PasswordHash: string;
  CreatedAt: Date;
  UpdatedAt: Date | null;
};

function mapUser(row: UserRow): UserRecord {
  return {
    id: row.Id,
    name: row.Name,
    email: row.Email,
    passwordHash: row.PasswordHash,
    createdAt: row.CreatedAt,
    updatedAt: row.UpdatedAt
  };
}

export async function findUserByEmail(email: string): Promise<UserRecord | null> {
  const pool = await getDbPool();
  const result = await pool
    .request()
    .input("email", sql.NVarChar(150), email)
    .query<UserRow>(
      `SELECT Id, Name, Email, PasswordHash, CreatedAt, UpdatedAt
       FROM dbo.Users
       WHERE Email = @email`
    );

  const [row] = result.recordset;
  return row ? mapUser(row) : null;
}

export async function findUserById(id: number): Promise<AuthUser | null> {
  const pool = await getDbPool();
  const result = await pool
    .request()
    .input("id", sql.Int, id)
    .query<Pick<UserRow, "Id" | "Name" | "Email">>(
      `SELECT Id, Name, Email
       FROM dbo.Users
       WHERE Id = @id`
    );

  const [row] = result.recordset;
  return row ? { id: row.Id, name: row.Name, email: row.Email } : null;
}

export async function createUser(input: {
  name: string;
  email: string;
  passwordHash: string;
}): Promise<AuthUser> {
  const pool = await getDbPool();
  const result = await pool
    .request()
    .input("name", sql.NVarChar(100), input.name)
    .input("email", sql.NVarChar(150), input.email)
    .input("passwordHash", sql.NVarChar(255), input.passwordHash)
    .query<Pick<UserRow, "Id" | "Name" | "Email">>(
      `INSERT INTO dbo.Users (Name, Email, PasswordHash)
       OUTPUT inserted.Id, inserted.Name, inserted.Email
       VALUES (@name, @email, @passwordHash)`
    );

  const [row] = result.recordset;
  return { id: row.Id, name: row.Name, email: row.Email };
}
