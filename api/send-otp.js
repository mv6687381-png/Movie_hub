
const express = require("express");
const nodemailer = require("nodemailer");
const router = express.Router();

// Gmail SMTP Configuration
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD
  }
});

// Send OTP API
router.post("/send-otp", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required"
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Save OTP in session
    req.session.email = email.toLowerCase();
    req.session.otp = otp;
    req.session.otpExpiry = Date.now() + 5 * 60 * 1000;
    req.session.emailVerified = false;

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: email,
      subject: "Your Handyman Website OTP",
      text: `Your OTP is ${otp}. It is valid for 5 minutes. Do not share it with anyone.`
    });

    res.json({
      success: true,
      message: "OTP sent successfully to your Gmail"
    });

  } catch (error) {
    console.error("Email Error:", error.message);

    res.status(500).json({
      success: false,
      message: "OTP email could not be sent"
    });
  }
});

module.exports = router;
