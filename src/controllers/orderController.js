import Order from "../models/Order.js";

// ─── POST /api/orders ─────────────────────────────────────────────────────────
export const createOrder = async (req, res, next) => {
  try {
    const { items, deliveryAddress, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No order items provided" });
    }

    const itemsPrice  = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const tax         = itemsPrice * 0.1;
    const deliveryFee = itemsPrice > 20 || itemsPrice === 0 ? 0 : 2.0; // Free delivery over $20
    const totalPrice  = itemsPrice + tax + deliveryFee;

    const order = await Order.create({
      user: req.user._id,
      items,
      deliveryAddress,
      paymentMethod: paymentMethod || "Cash on Delivery",
      itemsPrice,
      tax,
      deliveryFee,
      totalPrice,
    });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/orders/my-orders ────────────────────────────────────────────────
export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/orders/:id ──────────────────────────────────────────────────────
export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate("user", "fullName email");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Allow only the owner or an admin to view
    const isOwner = order.user._id.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to view this order" });
    }

    res.json(order);
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/orders  [Admin] ─────────────────────────────────────────────────
export const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate("user", "fullName email")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/orders/:id/status  [Admin] ─────────────────────────────────────
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    if (status === "Delivered") {
      order.deliveredAt = Date.now();
    }

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/orders/:id/cancel ───────────────────────────────────────────────
export const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    const isOwner = order.user.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to cancel this order" });
    }

    if (!["Pending", "Confirmed"].includes(order.status)) {
      return res.status(400).json({ message: `Cannot cancel an order with status: ${order.status}` });
    }

    order.status = "Cancelled";
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    next(error);
  }
};
