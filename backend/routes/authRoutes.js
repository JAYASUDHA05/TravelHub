const express = require("express");
const bcrypt = require("bcryptjs");
const pool = require("../db");

const router = express.Router();

// ==============================
// Signup
// ==============================
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required.",
      });
    }

    const [existingUsers] = await pool.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Email already registered.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      `INSERT INTO users (name, email, password, phone)
       VALUES (?, ?, ?, ?)`,
      [name, email, hashedPassword, phone || null]
    );

    res.status(201).json({
      success: true,
      message: "Signup successful!",
      userId: result.insertId,
    });
  } catch (error) {
    console.error("Signup error:", error);

    res.status(500).json({
      success: false,
      message: "Server error during signup.",
    });
  }
});

// ==============================
// Login
// ==============================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const [users] = await pool.query(
      `SELECT id, name, email, password, phone, created_at
       FROM users
       WHERE email = ?`,
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const user = users[0];

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    res.json({
      success: true,
      message: "Login successful!",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        created_at: user.created_at,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      success: false,
      message: "Server error during login.",
    });
  }
});

// ==============================
// Get user profile
// ==============================
router.get("/profile/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const [users] = await pool.query(
      `SELECT
        id,
        name,
        email,
        phone,
        created_at
       FROM users
       WHERE id = ?`,
      [userId]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.json({
      success: true,
      user: users[0],
    });
  } catch (error) {
    console.error("Get profile error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching profile.",
    });
  }
});

// ==============================
// Update user profile
// ==============================
router.put("/profile/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const { name, phone } = req.body;

    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name and phone number are required.",
      });
    }

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone) {
      return res.status(400).json({
        success: false,
        message: "Name and phone number are required.",
      });
    }

    const [result] = await pool.query(
      `UPDATE users
       SET name = ?, phone = ?
       WHERE id = ?`,
      [trimmedName, trimmedPhone, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const [users] = await pool.query(
      `SELECT
        id,
        name,
        email,
        phone,
        created_at
       FROM users
       WHERE id = ?`,
      [userId]
    );

    res.json({
      success: true,
      message: "Profile updated successfully!",
      user: users[0],
    });
  } catch (error) {
    console.error("Update profile error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while updating profile.",
    });
  }
});

// ==============================
// Reset Password
// ==============================
router.put("/reset-password", async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Email and new password are required.",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 6 characters.",
      });
    }

    // Check whether the email exists
    const [users] = await pool.query(
      "SELECT id FROM users WHERE email = ?",
      [email.trim()]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No account found with this email address.",
      });
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    );

    // Update password
    await pool.query(
      `UPDATE users
       SET password = ?
       WHERE email = ?`,
      [hashedPassword, email.trim()]
    );

    res.json({
      success: true,
      message: "Password updated successfully!",
    });
  } catch (error) {
    console.error(
      "Reset password error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while resetting password.",
    });
  }
});

module.exports = router;
