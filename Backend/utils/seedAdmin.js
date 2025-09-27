// utils/seedAdmin.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.js";
import connectDB from "../config/db.js";

dotenv.config();
connectDB();

const seed = async () => {
  try {
    const adminEmail = "admin@healthcare.com";
    const exists = await User.findOne({ email: adminEmail });
    if (exists) {
      console.log("Admin already exists");
      process.exit();
    }
    const admin = new User({ name: "Admin", email: adminEmail, password: "admin123", role: "admin" });
    await admin.save();
    console.log("Admin created: admin@healthcare.com / admin123");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
