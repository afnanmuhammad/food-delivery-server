import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  menuItem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "MenuItem",
    required: true,
  },
  name:     { type: String,  required: true },
  price:    { type: Number,  required: true },
  quantity: { type: Number,  required: true, min: 1 },
  image:    { type: String,  default: "" },
});

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [orderItemSchema],

    // Snapshot of delivery address at time of order
    deliveryAddress: {
      fullName: { type: String, required: true },
      phone:    { type: String, required: true },
      city:     { type: String, required: true },
      address:  { type: String, required: true },
    },

    itemsPrice:    { type: Number, required: true, default: 0 },
    tax:           { type: Number, required: true, default: 0 },
    deliveryFee:   { type: Number, required: true, default: 0 },
    totalPrice:    { type: Number, required: true, default: 0 },

    paymentMethod: {
      type: String,
      required: true,
      enum: ["Cash on Delivery", "Card", "Online"],
      default: "Cash on Delivery",
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
    paidAt: {
      type: Date,
    },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Preparing", "Out for Delivery", "Delivered", "Cancelled"],
      default: "Pending",
    },
    deliveredAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
