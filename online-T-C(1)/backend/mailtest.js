require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

transporter.sendMail({
  from: process.env.MAIL_USER,
  to: "harishs1520@gmail.com",
  subject: "Test Email",
  text: "Hello, this is a test email from Node.js",
})
  .then(info => console.log("Test email sent:", info.response))
  .catch(err => console.error("Test email error:", err));
