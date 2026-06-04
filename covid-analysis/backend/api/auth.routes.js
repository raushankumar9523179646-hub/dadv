import { Router } from "express";
import {
  authenticateUser,
  createUser,
} from "../services/auth.service.js";
import { authMiddleware, meHandler, signToken } from "./auth.middleware.js";

const router = Router();

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await createUser({ name, email, password });
    const token = signToken(user);

    return res.status(201).json({
      message: "Account created successfully.",
      user,
      token,
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      message: error.message || "Unable to create account.",
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await authenticateUser({ email, password });
    const token = signToken(user);

    return res.json({
      message: "Login successful.",
      user,
      token,
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      message: error.message || "Unable to log in.",
    });
  }
});

router.get("/me", authMiddleware, meHandler);

export default router;
