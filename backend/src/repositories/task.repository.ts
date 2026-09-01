import sql from "mssql/msnodesqlv8.js";

import { getDbPool } from "../config/database.js";
import type { CreateTaskInput, Task, UpdateTaskInput } from "../modules/tasks/task.types.js";

type TaskRow = {
  Id: number;
  UserId: number;
  Title: string;
  Description: string | null;
  IsCompleted: boolean;
  CreatedAt: Date;
  UpdatedAt: Date | null;
};

function mapTask(row: TaskRow): Task {
  return {
    id: row.Id,
    userId: row.UserId,
    title: row.Title,
    description: row.Description,
    isCompleted: row.IsCompleted,
    createdAt: row.CreatedAt,
    updatedAt: row.UpdatedAt
  };
}

export async function listTasksByUser(userId: number): Promise<Task[]> {
  const pool = await getDbPool();
  const result = await pool
    .request()
    .input("userId", sql.Int, userId)
    .query<TaskRow>(
      `SELECT Id, UserId, Title, Description, IsCompleted, CreatedAt, UpdatedAt
       FROM dbo.Tasks
       WHERE UserId = @userId
       ORDER BY CreatedAt DESC`
    );

  return result.recordset.map(mapTask);
}

export async function findTaskById(input: { id: number; userId: number }): Promise<Task | null> {
  const pool = await getDbPool();
  const result = await pool
    .request()
    .input("id", sql.Int, input.id)
    .input("userId", sql.Int, input.userId)
    .query<TaskRow>(
      `SELECT Id, UserId, Title, Description, IsCompleted, CreatedAt, UpdatedAt
       FROM dbo.Tasks
       WHERE Id = @id AND UserId = @userId`
    );

  const [row] = result.recordset;
  return row ? mapTask(row) : null;
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  const pool = await getDbPool();
  const result = await pool
    .request()
    .input("userId", sql.Int, input.userId)
    .input("title", sql.NVarChar(150), input.title)
    .input("description", sql.NVarChar(500), input.description ?? null)
    .query<TaskRow>(
      `INSERT INTO dbo.Tasks (UserId, Title, Description)
       OUTPUT inserted.Id, inserted.UserId, inserted.Title, inserted.Description,
              inserted.IsCompleted, inserted.CreatedAt, inserted.UpdatedAt
       VALUES (@userId, @title, @description)`
    );

  return mapTask(result.recordset[0]);
}

export async function updateTask(input: UpdateTaskInput): Promise<Task | null> {
  const current = await findTaskById({ id: input.id, userId: input.userId });

  if (!current) {
    return null;
  }

  const nextDescription = Object.prototype.hasOwnProperty.call(input, "description")
    ? input.description ?? null
    : current.description;

  const pool = await getDbPool();
  const result = await pool
    .request()
    .input("id", sql.Int, input.id)
    .input("userId", sql.Int, input.userId)
    .input("title", sql.NVarChar(150), input.title ?? current.title)
    .input("description", sql.NVarChar(500), nextDescription)
    .input("isCompleted", sql.Bit, input.isCompleted ?? current.isCompleted)
    .query<TaskRow>(
      `UPDATE dbo.Tasks
       SET Title = @title,
           Description = @description,
           IsCompleted = @isCompleted,
           UpdatedAt = SYSUTCDATETIME()
       OUTPUT inserted.Id, inserted.UserId, inserted.Title, inserted.Description,
              inserted.IsCompleted, inserted.CreatedAt, inserted.UpdatedAt
       WHERE Id = @id AND UserId = @userId`
    );

  const [row] = result.recordset;
  return row ? mapTask(row) : null;
}

export async function deleteTask(input: { id: number; userId: number }): Promise<boolean> {
  const pool = await getDbPool();
  const result = await pool
    .request()
    .input("id", sql.Int, input.id)
    .input("userId", sql.Int, input.userId)
    .query("DELETE FROM dbo.Tasks WHERE Id = @id AND UserId = @userId");

  return (result.rowsAffected[0] ?? 0) > 0;
}
