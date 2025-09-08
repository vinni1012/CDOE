require('dotenv').config();
const nodemailer = require('nodemailer');

const sendEmail = async ({ to, subject, text, html }) => {
  try {
    // Create transporter using Gmail SMTP
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false, // TLS will be used automatically on port 587
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    // Send email
    const info = await transporter.sendMail({
      from: `"Support Portal" <${process.env.SMTP_USER}>`,
      to,
      subject,
      text,
      html
    });

    console.log(`Email sent to ${to}: ${info.messageId}`);
  } catch (err) {
    console.error('Email sending failed:', err.message);
  }
};

module.exports = sendEmail;
