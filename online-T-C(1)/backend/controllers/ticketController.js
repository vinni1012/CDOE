// Simple in-memory ticket storage
const Ticket = require("../models/Ticket");

let tickets = []; // in-memory array

exports.createTicket = (req, res) => {
  const { title, description, category, studentId, studentName, studentEmail } = req.body;

  const newTicket = new Ticket(
    tickets.length + 1,
    title,
    description,
    category,
    "open",
    studentId,
    studentName,
    studentEmail
  );

  tickets.push(newTicket);

  res.status(201).json(newTicket);
};

exports.getTicketsByStudent = (req, res) => {
  const { studentId } = req.params;
  const studentTickets = tickets.filter(ticket => ticket.studentId === studentId);
  res.json(studentTickets);
};

exports.getAllTickets = (req, res) => {
  res.json(tickets);
};
