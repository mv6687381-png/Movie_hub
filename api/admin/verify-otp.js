
const express = require("express");
const router = express.Router();

// Verify OTP API
router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email aur OTP dono required hain"
      });
    }

    // Session se OTP check karein
    const savedOTP = req.session?.otp;
    const savedEmail = req.session?.email;

    if (!savedOTP || !savedEmail) {
      return res.status(400).json({
        success: false,
        message: "OTP expire ho gaya hai"
      });
    }

    if (
      String(otp) !== String(savedOTP) ||
      email.toLowerCase() !== savedEmail.toLowerCase()
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP"
      });
    }

    // OTP verified
    req.session.otp = null;
    req.session.emailVerified = true;

    return res.status(200).json({
      success: true,
      message: "OTP successfully verified"
    });

  } catch (error) {
    console.error("OTP Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

module.exports = router;
