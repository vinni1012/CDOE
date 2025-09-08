const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("../config/database");
const User = require("../models/User");

dotenv.config();
connectDB();

const createAdmin = async () => {
  const adminExists = await User.findOne({ email: "admin@example.com" });
  if (adminExists) {
    console.log("Admin already exists");
    process.exit();
  }

  await User.create({
    name: "System Admin",
    email: "admin@example.com",
    password: "admin123",
    role: "admin"
  });

  console.log("Admin created: admin@example.com / admin123");
  process.exit();
};

createAdmin();
