export type Task = {
  id: number;
  userId: number;
  title: string;
  description: string | null;
  isCompleted: boolean;
  createdAt: Date;
  updatedAt: Date | null;
};

export type CreateTaskInput = {
  userId: number;
  title: string;
  description?: string | null;
};

export type UpdateTaskInput = {
  id: number;
  userId: number;
  title?: string;
  description?: string | null;
  isCompleted?: boolean;
};
