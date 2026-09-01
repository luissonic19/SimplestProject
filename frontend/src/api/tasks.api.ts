import { apiClient } from "./client";
import type { Task, TaskPayload, UpdateTaskPayload } from "../types/task";

type TaskResponse = {
  data: Task;
};

type TaskListResponse = {
  data: Task[];
};

export async function listTasks(): Promise<Task[]> {
  const response = await apiClient.get<TaskListResponse>("/tasks");
  return response.data.data;
}

export async function createTask(payload: TaskPayload): Promise<Task> {
  const response = await apiClient.post<TaskResponse>("/tasks", payload);
  return response.data.data;
}

export async function updateTask(id: number, payload: UpdateTaskPayload): Promise<Task> {
  const response = await apiClient.put<TaskResponse>(`/tasks/${id}`, payload);
  return response.data.data;
}

export async function deleteTask(id: number): Promise<void> {
  await apiClient.delete(`/tasks/${id}`);
}
