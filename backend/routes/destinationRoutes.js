const express = require("express");
const pool = require("../db");

const router = express.Router();

// Get all destinations
router.get("/", async (req, res) => {
  try {
    const [destinations] = await pool.query(
      "SELECT * FROM destinations ORDER BY id"
    );

    res.json({
      success: true,
      destinations
    });

  } catch (error) {
    console.error("Get destinations error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching destinations."
    });
  }
});

// Get one destination by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [destinations] = await pool.query(
      "SELECT * FROM destinations WHERE id = ?",
      [id]
    );

    if (destinations.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Destination not found."
      });
    }

    res.json({
      success: true,
      destination: destinations[0]
    });

  } catch (error) {
    console.error("Get destination error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching destination."
    });
  }
});

module.exports = router;