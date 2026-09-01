import { z } from "zod";

export const createTaskSchema = z.object({
  title: z.string().min(1).max(150),
  description: z.string().max(500).optional()
});

export const updateTaskSchema = z.object({
  title: z.string().min(1).max(150).optional(),
  description: z.string().max(500).nullable().optional(),
  isCompleted: z.boolean().optional()
}).refine((data) => Object.keys(data).length > 0, {
  message: "At least one field must be provided"
});
