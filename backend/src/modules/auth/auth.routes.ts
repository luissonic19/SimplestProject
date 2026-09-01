import { Router } from "express";

import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validateBody } from "../../middlewares/validate.middleware.js";
import { asyncHandler } from "../../utils/async-handler.js";
import { loginSchema, registerSchema } from "../../validations/auth.schema.js";
import * as authController from "./auth.controller.js";

export const authRoutes = Router();

authRoutes.post("/register", validateBody(registerSchema), asyncHandler(authController.register));
authRoutes.post("/login", validateBody(loginSchema), asyncHandler(authController.login));
authRoutes.get("/me", authMiddleware, asyncHandler(authController.me));
authRoutes.post("/logout", authMiddleware, asyncHandler(authController.logout));
