import express from "express";
import {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  cancelOrder,
} from "../controllers/orderController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Authenticated user routes
router.post("/",          protect, createOrder);
router.get("/my-orders",  protect, getMyOrders);
router.get("/:id",        protect, getOrderById);
router.put("/:id/cancel", protect, cancelOrder);

// Admin-only routes
router.get("/",              protect, adminOnly, getAllOrders);
router.put("/:id/status",    protect, adminOnly, updateOrderStatus);

export default router;
