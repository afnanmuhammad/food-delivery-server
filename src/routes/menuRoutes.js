import express from "express";
import {
  getAllMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "../controllers/menuController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Public routes
router.get("/",    getAllMenuItems);
router.get("/:id", getMenuItemById);

// Admin-only routes
router.post("/",       protect, adminOnly, upload.single("image"), createMenuItem);
router.put("/:id",     protect, adminOnly, upload.single("image"), updateMenuItem);
router.delete("/:id",  protect, adminOnly, deleteMenuItem);

export default router;
