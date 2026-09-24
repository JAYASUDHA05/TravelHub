const express = require("express");
const pool = require("../db");

const router = express.Router();

// Create booking
router.post("/", async (req, res) => {
  try {
    const {
      user_id,
      package_id,
      travel_date,
      travelers,
      total_amount,
    } = req.body;

    if (
      !user_id ||
      !package_id ||
      !travel_date ||
      !travelers ||
      total_amount === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "All booking details are required.",
      });
    }

    if (Number(travelers) < 1) {
      return res.status(400).json({
        success: false,
        message: "Number of travelers must be at least 1.",
      });
    }

    const [result] = await pool.query(
      `INSERT INTO bookings
       (user_id, package_id, travel_date, travelers, total_amount, status)
       VALUES (?, ?, ?, ?, ?, 'Confirmed')`,
      [
        user_id,
        package_id,
        travel_date,
        Number(travelers),
        Number(total_amount),
      ]
    );

    res.status(201).json({
      success: true,
      message: "Booking created successfully!",
      bookingId: result.insertId,
    });
  } catch (error) {
    console.error("Create booking error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while creating booking.",
    });
  }
});

// Get bookings for a user
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const [bookings] = await pool.query(
      `SELECT
        b.id,
        b.user_id,
        b.package_id,
        b.travel_date,
        b.travelers,
        b.total_amount,
        b.status,
        b.created_at,
        p.title,
        p.duration,
        p.price,
        a.name AS agency,
        d.name AS destination
      FROM bookings b
      JOIN packages p ON b.package_id = p.id
      JOIN agencies a ON p.agency_id = a.id
      JOIN destinations d ON p.destination_id = d.id
      WHERE b.user_id = ?
      ORDER BY b.created_at DESC`,
      [userId]
    );

    res.json({
      success: true,
      bookings,
    });
  } catch (error) {
    console.error("Get bookings error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching bookings.",
    });
  }
});

module.exports = router;