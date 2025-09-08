const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");
const { protect, adminOnly } = require("../middleware/auth");

// Student: create a ticket
router.post("/", protect, async (req, res) => {
  if (req.user.role !== "student") {
    return res.status(403).json({ message: "Only students can create tickets" });
  }

  const ticket = await Ticket.create({
    title: req.body.title,
    description: req.body.description,
    category: req.body.category,
    student: req.user._id
  });

  res.json(ticket);
});

// Student: view their own tickets
router.get("/my", protect, async (req, res) => {
  const tickets = await Ticket.find({ student: req.user._id });
  res.json(tickets);
});

// Admin: view all tickets
router.get("/", protect, adminOnly, async (req, res) => {
  const tickets = await Ticket.find().populate("student", "name email");
  res.json(tickets);
});

// Admin: mark ticket as resolved
router.put("/:id/resolve", protect, adminOnly, async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ message: "Ticket not found" });

  ticket.status = "resolved";
  await ticket.save();
  res.json({ message: "Ticket resolved" });
});

module.exports = router;
