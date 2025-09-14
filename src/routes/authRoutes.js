import { Router } from "express";
import {
  register,
  login,
  verifyEmail,
  profile,
  forgetPassword,
  resetPassword,
  logout,
} from "../controllers/authController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/verify-email", verifyEmail);
router.get("/profile", authMiddleware, profile);
router.post("/forget-password", forgetPassword);
router.post("/reset-password", resetPassword);
router.post("/logout", authMiddleware, logout);

export default router;
