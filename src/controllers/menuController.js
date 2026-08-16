import MenuItem from "../models/MenuItem.js";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ─── GET /api/menu ────────────────────────────────────────────────────────────
// Supports ?category=Burger&search=royale&featured=true
export const getAllMenuItems = async (req, res, next) => {
  try {
    const { category, search, featured } = req.query;
    const filter = { isAvailable: true };

    if (category) filter.category = category;
    if (featured === "true") filter.isFeatured = true;
    if (search) filter.name = { $regex: search, $options: "i" };

    const items = await MenuItem.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/menu/:id ────────────────────────────────────────────────────────
export const getMenuItemById = async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: "Menu item not found" });
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

// ─── DEFAULT IMAGES MAP ────────────────────────────────────────────────────────
const DEFAULT_IMAGE = "/uploads/default-food.svg";
const uploadsDirectory = path.resolve(__dirname, "../../uploads");

const removeUploadedFile = async (image) => {
  if (!image || !image.startsWith("/uploads/") || image === DEFAULT_IMAGE) return;
  await fs.unlink(path.join(uploadsDirectory, path.basename(image))).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
};

const getRating = (value) => {
  const rating = Number(value);
  return Number.isFinite(rating) && rating >= 1 && rating <= 5 ? rating : 4.5;
};

// ─── POST /api/menu  [Admin] ──────────────────────────────────────────────────
export const createMenuItem = async (req, res, next) => {
  try {
    let image = req.file
      ? `/uploads/${req.file.filename}`
      : req.body.image || "";

    const category = req.body.category || "Burger";

    if (!image) image = DEFAULT_IMAGE;

    const price = Number(req.body.price);
    const rating = getRating(req.body.rating);
    const isAvailable = req.body.isAvailable === undefined ? true : (req.body.isAvailable === true || req.body.isAvailable === "true");

    const newItemData = {
      name: req.body.name,
      description: req.body.description,
      price: isNaN(price) ? 0 : price,
      category,
      image,
      rating,
      weight: req.body.weight || "Standard",
      isAvailable,
      isFeatured: req.body.isFeatured === true || req.body.isFeatured === "true",
    };

    const item = await MenuItem.create(newItemData);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/menu/:id  [Admin] ───────────────────────────────────────────────
export const updateMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: "Menu item not found" });
    }

    const fields = ["name", "description", "price", "category", "rating", "weight"];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        if (field === "price" || field === "rating") {
          const num = Number(req.body[field]);
          if (field === "rating") {
            item[field] = getRating(req.body[field]);
          } else if (!isNaN(num)) {
            item[field] = num;
          }
        } else {
          item[field] = req.body[field];
        }
      }
    });

    if (req.body.isFeatured !== undefined) {
      item.isFeatured = req.body.isFeatured === true || req.body.isFeatured === "true";
    }
    if (req.body.isAvailable !== undefined) {
      item.isAvailable = req.body.isAvailable === true || req.body.isAvailable === "true";
    }

    if (req.file) {
      const previousImage = item.image;
      item.image = `/uploads/${req.file.filename}`;
      await item.save();
      await removeUploadedFile(previousImage);
      return res.json(item);
    } else if (req.body.image !== undefined) {
      if (req.body.image === "") {
        item.image = DEFAULT_IMAGE;
      } else {
        item.image = req.body.image;
      }
    }

    res.json(await item.save());
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/menu/:id  [Admin] ───────────────────────────────────────────
export const deleteMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: "Menu item not found" });
    }
    await removeUploadedFile(item.image);
    res.json({ message: "Menu item deleted successfully" });
  } catch (error) {
    next(error);
  }
};
