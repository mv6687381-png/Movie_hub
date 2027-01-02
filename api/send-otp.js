
const express = require("express");
const nodemailer = require("nodemailer");
const router = express.Router();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

router.post("/send-otp", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email required"
      });
    }

    const otp = String(
      Math.floor(100000 + Math.random() * 900000)
    );

    req.session.email = email;
    req.session.otp = otp;
    req.session.otpExpiry = Date.now() + 5 * 60 * 1000;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your Handyman Website OTP",
      text: `Your OTP is ${otp}. It expires in 5 minutes.`
    });

    res.json({
      success: true,
      message: "OTP sent successfully"
    });

  } catch (error) {
    console.error("Email error:", error.message);

    res.status(500).json({
      success: false,
      message: "OTP email could not be sent"
    });
  }
});

module.exports = router;
