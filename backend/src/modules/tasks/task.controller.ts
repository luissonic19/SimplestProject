import type { Request, Response } from "express";

import { HttpError } from "../../utils/http-error.js";
import * as taskService from "./task.service.js";

function getAuthenticatedUserId(req: Request): number {
  if (!req.user) {
    throw new HttpError(401, "Authentication token is required");
  }

  return req.user.id;
}

function parseTaskId(req: Request): number {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, "Task id must be a positive integer");
  }

  return id;
}

export async function listTasks(req: Request, res: Response): Promise<void> {
  const userId = getAuthenticatedUserId(req);
  const tasks = await taskService.listUserTasks(userId);

  res.json({ data: tasks });
}

export async function createTask(req: Request, res: Response): Promise<void> {
  const userId = getAuthenticatedUserId(req);
  const task = await taskService.createUserTask({
    userId,
    title: req.body.title,
    description: req.body.description ?? null
  });

  res.status(201).json({ data: task });
}

export async function updateTask(req: Request, res: Response): Promise<void> {
  const userId = getAuthenticatedUserId(req);
  const task = await taskService.updateUserTask({
    id: parseTaskId(req),
    userId,
    title: req.body.title,
    description: req.body.description,
    isCompleted: req.body.isCompleted
  });

  res.json({ data: task });
}

export async function deleteTask(req: Request, res: Response): Promise<void> {
  const userId = getAuthenticatedUserId(req);

  await taskService.deleteUserTask({
    id: parseTaskId(req),
    userId
  });

  res.status(204).send();
}
