export type Task = {
  id: number;
  userId: number;
  title: string;
  description: string | null;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string | null;
};

export type TaskPayload = {
  title: string;
  description?: string | null;
  isCompleted?: boolean;
};

export type UpdateTaskPayload = Partial<TaskPayload>;
