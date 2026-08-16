import Category from "../models/Category.js";

// ─── GET /api/categories ──────────────────────────────────────────────────────
export const getAllCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/categories/:id ──────────────────────────────────────────────────
export const getCategoryById = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.json(category);
  } catch (error) {
    next(error);
  }
};

// ─── POST /api/categories  [Admin] ────────────────────────────────────────────
export const createCategory = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Category name is required" });
    }

    const image = req.file
      ? `/uploads/${req.file.filename}`
      : req.body.image || "";

    const categoryExists = await Category.findOne({ name: { $regex: new RegExp(`^${name}$`, "i") } });
    if (categoryExists) {
      return res.status(409).json({ message: "Category already exists" });
    }

    const category = await Category.create({ name, image });
    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/categories/:id  [Admin] ──────────────────────────────────────────
export const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    if (req.body.name !== undefined) {
      category.name = req.body.name;
    }

    if (req.file) {
      category.image = `/uploads/${req.file.filename}`;
    } else if (req.body.image !== undefined) {
      category.image = req.body.image;
    }

    const updatedCategory = await category.save();
    res.json(updatedCategory);
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/categories/:id  [Admin] ───────────────────────────────────────
export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    next(error);
  }
};
