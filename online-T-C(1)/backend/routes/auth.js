const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Register student
router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  if (role === "admin") {
    return res.status(400).json({ message: "Cannot register as admin here" });
  }

  const userExists = await User.findOne({ email });
  if (userExists) return res.status(400).json({ message: "User already exists" });

  const user = await User.create({ name, email, password, role: "student" });
  res.json({ message: "Student registered successfully" });
});

// Login for students
router.post("/login/student", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || user.role !== "student") {
    return res.status(401).json({ message: "Invalid credentials for student portal" });
  }

  if (await user.matchPassword(password)) {
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ token });
  } else {
    res.status(401).json({ message: "Invalid password" });
  }
});

// Login for admins
router.post("/login/admin", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || user.role !== "admin") {
    return res.status(401).json({ message: "Invalid credentials for admin portal" });
  }

  if (await user.matchPassword(password)) {
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ token });
  } else {
    res.status(401).json({ message: "Invalid password" });
  }
});

module.exports = router;
