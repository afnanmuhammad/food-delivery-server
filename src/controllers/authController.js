import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// ─── POST /api/auth/register ───────────────────────────────────────────────────
export const registerUser = async (req, res, next) => {
  try {
    const { fullName, email, phone, city, address, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email is already registered" });
    }

    const user = await User.create({ fullName, email, phone, city, address, password, role });

    res.status(201).json({
      _id:      user._id,
      fullName: user.fullName,
      email:    user.email,
      phone:    user.phone,
      city:     user.city,
      address:  user.address,
      role:     user.role,
      token:    generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

// ─── POST /api/auth/login ─────────────────────────────────────────────────────
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    console.log(req.body);
    

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: "Account is deactivated. Please contact support." });
    }

    res.json({
      _id:      user._id,
      fullName: user.fullName,
      email:    user.email,
      phone:    user.phone,
      city:     user.city,
      address:  user.address,
      role:     user.role,
      token:    generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/auth/me ─────────────────────────────────────────────────────────
export const getMe = async (req, res) => {
  res.json(req.user);
};
