const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");

// Reset Password API
router.post("/reset-password", async (req, res) => {
  try {
    const { email, newPassword, confirmPassword } = req.body;

    if (!email || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match"
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters"
      });
    }

    if (!req.session?.emailVerified ||
        req.session?.email?.toLowerCase() !== email.toLowerCase()) {
      return res.status(403).json({
        success: false,
        message: "Please verify OTP first"
      });
    }

    // Password hash
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // TODO: Database mein hashedPassword save karein
    // Example: await User.updateOne({ email }, { password: hashedPassword });

    req.session.emailVerified = false;
    req.session.email = null;

    return res.status(200).json({
      success: true,
      message: "Password reset successfully"
    });

  } catch (error) {
    console.error("Reset Password Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

module.exports = router;

