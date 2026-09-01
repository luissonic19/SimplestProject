import * as taskRepository from "../../repositories/task.repository.js";
import { HttpError } from "../../utils/http-error.js";
import type { CreateTaskInput, Task, UpdateTaskInput } from "./task.types.js";

export async function listUserTasks(userId: number): Promise<Task[]> {
  return taskRepository.listTasksByUser(userId);
}

export async function createUserTask(input: CreateTaskInput): Promise<Task> {
  return taskRepository.createTask(input);
}

export async function updateUserTask(input: UpdateTaskInput): Promise<Task> {
  const task = await taskRepository.updateTask(input);

  if (!task) {
    throw new HttpError(404, "Task was not found");
  }

  return task;
}

export async function deleteUserTask(input: { id: number; userId: number }): Promise<void> {
  const wasDeleted = await taskRepository.deleteTask(input);

  if (!wasDeleted) {
    throw new HttpError(404, "Task was not found");
  }
}
