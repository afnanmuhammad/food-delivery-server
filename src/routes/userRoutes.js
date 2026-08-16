import express from "express";
import {
  getUserProfile,
  updateUserProfile,
  getAllUsers,
  deleteUser,
  toggleUserActive,
  changeUserRole,
} from "../controllers/userController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Authenticated user routes
router.get("/profile",  protect, getUserProfile);
router.put("/profile",  protect, updateUserProfile);

// Admin-only routes
router.get("/",                      protect, adminOnly, getAllUsers);
router.delete("/:id",                protect, adminOnly, deleteUser);
router.put("/:id/toggle-active",     protect, adminOnly, toggleUserActive);
router.put("/:id/role",              protect, adminOnly, changeUserRole);

export default router;
