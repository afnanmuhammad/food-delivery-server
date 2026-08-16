import User from "../models/User.js";
import Category from "../models/Category.js";
import MenuItem from "../models/MenuItem.js";

const DEFAULT_FOOD_IMAGE = "/uploads/default-food.svg";

const DEFAULT_CATEGORIES = [
  {
    name: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
  },
  {
    name: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
  },
  {
    name: "Chicken",
    image: "https://images.unsplash.com/photo-1608039755401-742074f0548d",
  },
  {
    name: "Drinks",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e",
  },
  {
    name: "Desserts",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b",
  },
  {
    name: "Sides",
    image: "https://images.unsplash.com/photo-1576107232684-1279f390859f",
  },
];

export const initDb = async () => {
  try {
    await MenuItem.updateMany(
      { $or: [{ image: { $exists: false } }, { image: "" }, { rating: { $exists: false } }, { isAvailable: { $exists: false } }] },
      [
        {
          $set: {
            image: { $cond: [{ $in: ["$image", [null, ""]] }, DEFAULT_FOOD_IMAGE, "$image"] },
            rating: { $cond: [{ $and: [{ $gte: ["$rating", 1] }, { $lte: ["$rating", 5] }] }, "$rating", 4.5] },
            isAvailable: { $ifNull: ["$isAvailable", true] },
          },
        },
      ],
    );

    // 1. Check/create default admin
    const adminEmail = "admin@example.com";
    const adminExists = await User.findOne({ email: adminEmail });
    if (!adminExists) {
      await User.create({
        fullName: "Admin",
        email: adminEmail,
        password: "Admin@123",
        role: "admin",
        phone: "03001234567",
        city: "New York",
        address: "123 Admin Headquarter, NY 10001",
        isActive: true,
      });
      console.log("👤 Default Admin account created successfully! (admin@example.com / Admin@123)");
    }

    // 2. Check/create default user
    const userEmail = "user@example.com";
    const userExists = await User.findOne({ email: userEmail });
    if (!userExists) {
      await User.create({
        fullName: "Demo User",
        email: userEmail,
        password: "User@123",
        role: "customer",
        phone: "03007654321",
        city: "New York",
        address: "456 User Street, NY 10002",
        isActive: true,
      });
      console.log("👤 Default User account created successfully! (user@example.com / User@123)");
    }

    // 3. Check/create default categories
    for (const cat of DEFAULT_CATEGORIES) {
      const catExists = await Category.findOne({ name: cat.name });
      if (!catExists) {
        await Category.create(cat);
        console.log(`📂 Seeded default category: ${cat.name}`);
      }
    }
  } catch (error) {
    console.error("❌ Error initializing default DB entries:", error.message);
  }
};

export default initDb;
