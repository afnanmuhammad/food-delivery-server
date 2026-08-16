import User from "../models/User.js";

// ─── GET /api/users/profile ───────────────────────────────────────────────────
export const getUserProfile = async (req, res) => {
  res.json(req.user);
};

// ─── PUT /api/users/profile ───────────────────────────────────────────────────
export const updateUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("+password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const { fullName, phone, city, address, password } = req.body;

    if (fullName) user.fullName = fullName;
    if (phone)    user.phone    = phone;
    if (city)     user.city     = city;
    if (address)  user.address  = address;
    if (password) user.password = password; // will be hashed by pre-save hook

    const updatedUser = await user.save();

    res.json({
      _id:      updatedUser._id,
      fullName: updatedUser.fullName,
      email:    updatedUser.email,
      phone:    updatedUser.phone,
      city:     updatedUser.city,
      address:  updatedUser.address,
      role:     updatedUser.role,
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/users  [Admin] ──────────────────────────────────────────────────
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/users/:id  [Admin] ──────────────────────────────────────────
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/users/:id/toggle-active  [Admin] ────────────────────────────────
export const toggleUserActive = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    user.isActive = !user.isActive;
    await user.save();
    res.json({ message: `User ${user.isActive ? "activated" : "deactivated"} successfully`, isActive: user.isActive });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/users/:id/role  [Admin] ─────────────────────────────────────────
export const changeUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!role || !["customer", "admin"].includes(role)) {
      return res.status(400).json({ message: "Invalid role specified" });
    }
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    user.role = role;
    await user.save();
    res.json({ message: `User role updated to ${role} successfully`, role: user.role });
  } catch (error) {
    next(error);
  }
};

