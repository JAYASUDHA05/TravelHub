const express = require("express");
const pool = require("../db");

const router = express.Router();

// ==========================================
// Create booking
// ==========================================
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

    if (Number(total_amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Total amount must be greater than zero.",
      });
    }

    // Check whether the package exists
    const [packages] = await pool.query(
      "SELECT id, price FROM packages WHERE id = ?",
      [package_id]
    );

    if (packages.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Package not found.",
      });
    }

    const packagePrice = Number(packages[0].price);
    const expectedTotal =
      packagePrice * Number(travelers);

    // Make sure the amount sent by frontend
    // matches the package price
    if (Number(total_amount) !== expectedTotal) {
      return res.status(400).json({
        success: false,
        message: "Invalid total booking amount.",
      });
    }

    const [result] = await pool.query(
      `INSERT INTO bookings
       (
         user_id,
         package_id,
         travel_date,
         travelers,
         total_amount,
         status
       )
       VALUES (?, ?, ?, ?, ?, 'Confirmed')`,
      [
        user_id,
        package_id,
        travel_date,
        Number(travelers),
        expectedTotal,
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

// ==========================================
// Get bookings for a user
// ==========================================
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

        d.id AS destination_id,
        d.name AS destination

      FROM bookings b

      JOIN packages p
        ON b.package_id = p.id

      JOIN agencies a
        ON p.agency_id = a.id

      JOIN destinations d
        ON p.destination_id = d.id

      WHERE b.user_id = ?

      ORDER BY b.created_at DESC`,
      [userId]
    );

    res.json({
      success: true,
      bookings,
    });
  } catch (error) {
    console.error(
      "Get bookings error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching bookings.",
    });
  }
});

// ==========================================
// Get one booking
// ==========================================
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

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

        d.id AS destination_id,
        d.name AS destination

      FROM bookings b

      JOIN packages p
        ON b.package_id = p.id

      JOIN agencies a
        ON p.agency_id = a.id

      JOIN destinations d
        ON p.destination_id = d.id

      WHERE b.id = ?`,
      [id]
    );

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    res.json({
      success: true,
      booking: bookings[0],
    });
  } catch (error) {
    console.error(
      "Get booking error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching booking.",
    });
  }
});

// ==========================================
// Cancel / delete booking
// ==========================================
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Check whether booking exists
    const [existingBookings] = await pool.query(
      `SELECT id, status
       FROM bookings
       WHERE id = ?`,
      [id]
    );

    if (existingBookings.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    const [result] = await pool.query(
      `DELETE FROM bookings
       WHERE id = ?`,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking could not be cancelled.",
      });
    }

    res.json({
      success: true,
      message: "Booking cancelled successfully.",
    });
  } catch (error) {
    console.error(
      "Cancel booking error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while cancelling booking.",
    });
  }
});

module.exports = router;