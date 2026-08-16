/**
 * Seeder Script
 * -------------
 * Populates the database with sample categories, menu items, admin user, and customer user.
 *
 * Usage:
 *   node src/utils/seeder.js          → import data
 *   node src/utils/seeder.js --destroy → wipe all data
 */

import mongoose from "mongoose";
import dotenv from "dotenv";
import MenuItem from "../models/MenuItem.js";
import User from "../models/User.js";
import Order from "../models/Order.js";
import Category from "../models/Category.js";

dotenv.config();

// ─── Unsplash Default Images ──────────────────────────────────────────────────
const DEFAULT_IMAGES = {
  Burgers: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
  Pizza: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
  Chicken: "https://images.unsplash.com/photo-1608039755401-742074f0548d",
  Drinks: "https://images.unsplash.com/photo-1544145945-f90425340c7e",
  Desserts: "https://images.unsplash.com/photo-1551024601-bec78aea704b",
  Sides: "https://images.unsplash.com/photo-1576107232684-1279f390859f",
};

// ─── Default Categories ────────────────────────────────────────────────────────
const sampleCategories = [
  { name: "Burgers", image: DEFAULT_IMAGES.Burgers },
  { name: "Pizza", image: DEFAULT_IMAGES.Pizza },
  { name: "Chicken", image: DEFAULT_IMAGES.Chicken },
  { name: "Drinks", image: DEFAULT_IMAGES.Drinks },
  { name: "Desserts", image: DEFAULT_IMAGES.Desserts },
  { name: "Sides", image: DEFAULT_IMAGES.Sides },
];

// ─── Sample Food Items ────────────────────────────────────────────────────────
const sampleMenuItems = [
  // ── Burgers ────────────────────────────────────────────────────────────────
  {
    name: "Royale De Luxe Burger",
    category: "Burgers",
    price: 4.50,
    weight: "180 g",
    rating: 4.8,
    description: "Premium beef patty with fresh cheddar cheese, caramelized onions, and signature sauce.",
    image: DEFAULT_IMAGES.Burgers,
    isFeatured: true,
  },
  {
    name: "Classic Cheeseburger",
    category: "Burgers",
    price: 3.50,
    weight: "150 g",
    rating: 4.5,
    description: "Juicy beef patty with sliced pickle, cheddar, and tomato sauce.",
    image: DEFAULT_IMAGES.Burgers,
    isFeatured: false,
  },
  {
    name: "Spicy Zinger Burger",
    category: "Burgers",
    price: 5.00,
    weight: "250 g",
    rating: 4.7,
    description: "Crispy chicken breast fillet coated in spicy breading, served with fresh lettuce.",
    image: DEFAULT_IMAGES.Burgers,
    isFeatured: true,
  },
  {
    name: "Double Smash Burger",
    category: "Burgers",
    price: 8.50,
    weight: "300 g",
    rating: 4.9,
    description: "Two smashed beef patties with American cheese, caramelized onions, and secret sauce.",
    image: DEFAULT_IMAGES.Burgers,
    isFeatured: true,
  },

  // ── Pizzas ─────────────────────────────────────────────────────────────────
  {
    name: "Royale De Luxe Pizza",
    category: "Pizza",
    price: 8.50,
    weight: "320 g",
    rating: 4.9,
    description: "Thin crust pizza topped with rich tomato sauce, premium mozzarella, pepperoni, and fresh basil.",
    image: DEFAULT_IMAGES.Pizza,
    isFeatured: true,
  },
  {
    name: "Margherita Supreme",
    category: "Pizza",
    price: 6.90,
    weight: "290 g",
    rating: 4.6,
    description: "Classic Italian pizza with sliced fresh mozzarella, tomatoes, and extra virgin olive oil.",
    image: DEFAULT_IMAGES.Pizza,
    isFeatured: false,
  },
  {
    name: "BBQ Chicken Pizza",
    category: "Pizza",
    price: 9.20,
    weight: "340 g",
    rating: 4.8,
    description: "Grilled chicken strips, sweet red onions, and smoky hickory BBQ sauce.",
    image: DEFAULT_IMAGES.Pizza,
    isFeatured: true,
  },

  // ── Chicken ────────────────────────────────────────────────────────────────
  {
    name: "Crispy Chicken Tenders",
    category: "Chicken",
    price: 5.50,
    weight: "220 g",
    rating: 4.6,
    description: "Hand-breaded chicken breast tenders fried to a golden crisp. Served with honey mustard.",
    image: DEFAULT_IMAGES.Chicken,
    isFeatured: false,
  },
  {
    name: "Spicy Buffalo Wings",
    category: "Chicken",
    price: 7.20,
    weight: "300 g",
    rating: 4.7,
    description: "Tossed in hot and tangy buffalo sauce, accompanied by celery sticks and blue cheese dip.",
    image: DEFAULT_IMAGES.Chicken,
    isFeatured: true,
  },
  {
    name: "Flame Grilled Chicken",
    category: "Chicken",
    price: 11.50,
    weight: "450 g",
    rating: 4.9,
    description: "Half chicken marinated in herbs and garlic, flame-grilled to succulent perfection.",
    image: DEFAULT_IMAGES.Chicken,
    isFeatured: true,
  },

  // ── Sides ──────────────────────────────────────────────────────────────────
  {
    name: "Loaded Cheese Fries",
    category: "Sides",
    price: 3.99,
    weight: "200 g",
    rating: 4.5,
    description: "Crispy golden fries smothered with melted cheese sauce and jalapeños.",
    image: DEFAULT_IMAGES.Sides,
    isFeatured: false,
  },
  {
    name: "Onion Rings",
    category: "Sides",
    price: 2.99,
    weight: "150 g",
    rating: 4.3,
    description: "Crunchy beer-battered onion rings served with smoky dipping sauce.",
    image: DEFAULT_IMAGES.Sides,
    isFeatured: false,
  },

  // ── Drinks ─────────────────────────────────────────────────────────────────
  {
    name: "Classic Lemonade",
    category: "Drinks",
    price: 2.50,
    weight: "400 ml",
    rating: 4.4,
    description: "Freshly squeezed lemon juice with mint and a hint of sugar syrup.",
    image: DEFAULT_IMAGES.Drinks,
    isFeatured: false,
  },
  {
    name: "Mango Shake",
    category: "Drinks",
    price: 3.50,
    weight: "500 ml",
    rating: 4.8,
    description: "Thick creamy mango milkshake made with real alphonso mangoes.",
    image: DEFAULT_IMAGES.Drinks,
    isFeatured: true,
  },

  // ── Desserts ───────────────────────────────────────────────────────────────
  {
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: 4.50,
    weight: "180 g",
    rating: 4.9,
    description: "Warm chocolate cake with a gooey molten centre. Served with vanilla ice cream.",
    image: DEFAULT_IMAGES.Desserts,
    isFeatured: true,
  },
];

// ─── Default Users ─────────────────────────────────────────────────────────────
const sampleUsers = [
  {
    fullName: "Admin",
    email: "admin@example.com",
    phone: "03001234567",
    city: "New York",
    address: "123 Admin Headquarter, NY 10001",
    password: "Admin@123",
    role: "admin",
    isActive: true,
  },
  {
    fullName: "Demo User",
    email: "user@example.com",
    phone: "03007654321",
    city: "New York",
    address: "456 User Street, NY 10002",
    password: "User@123",
    role: "customer",
    isActive: true,
  },
];

// ─── Seed Logic ──────────────────────────────────────────────────────────────
const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected for Seeding");

    // Clear existing data
    await Category.deleteMany();
    await MenuItem.deleteMany();
    await User.deleteMany();
    await Order.deleteMany();
    console.log("🗑️ Existing data cleared");

    // Insert categories
    await Category.insertMany(sampleCategories);
    console.log(`📂 Seeded ${sampleCategories.length} categories`);

    // Insert menu items
    await MenuItem.insertMany(sampleMenuItems);
    console.log(`🍔 Seeded ${sampleMenuItems.length} menu items`);

    // Insert users
    for (const u of sampleUsers) {
      await User.create(u);
    }
    console.log("👤 Default users created (admin@example.com / Admin@123) and (user@example.com / User@123)");

    console.log("\n✨ Database seeded successfully!\n");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error.message);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    await Category.deleteMany();
    await MenuItem.deleteMany();
    await User.deleteMany();
    await Order.deleteMany();

    console.log("🗑️ All data destroyed successfully");
    process.exit(0);
  } catch (error) {
    console.error("❌ Destroy error:", error.message);
    process.exit(1);
  }
};

if (process.argv[2] === "--destroy") {
  destroyData();
} else {
  importData();
}
