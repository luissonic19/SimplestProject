import { Router } from "express";

import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validateBody } from "../../middlewares/validate.middleware.js";
import { asyncHandler } from "../../utils/async-handler.js";
import { createTaskSchema, updateTaskSchema } from "../../validations/task.schema.js";
import * as taskController from "./task.controller.js";

export const taskRoutes = Router();

taskRoutes.use(authMiddleware);

taskRoutes.get("/", asyncHandler(taskController.listTasks));
taskRoutes.post("/", validateBody(createTaskSchema), asyncHandler(taskController.createTask));
taskRoutes.put("/:id", validateBody(updateTaskSchema), asyncHandler(taskController.updateTask));
taskRoutes.delete("/:id", asyncHandler(taskController.deleteTask));
