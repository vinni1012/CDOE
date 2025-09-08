const mongoose = require("mongoose");

const TicketSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ["fees", "technical", "class", "other"], default: "other" },
  status: { type: String, enum: ["open", "resolved"], default: "open" },
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

module.exports = mongoose.model("Ticket", TicketSchema);
