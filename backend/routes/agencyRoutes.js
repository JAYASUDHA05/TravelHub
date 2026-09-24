const express = require("express");
const pool = require("../db");

const router = express.Router();

// Get all agencies
router.get("/", async (req, res) => {
  try {
    const [agencies] = await pool.query(
      "SELECT * FROM agencies ORDER BY id"
    );

    res.json({
      success: true,
      agencies
    });

  } catch (error) {
    console.error("Get agencies error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching agencies."
    });
  }
});

// Get one agency by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [agencies] = await pool.query(
      "SELECT * FROM agencies WHERE id = ?",
      [id]
    );

    if (agencies.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Agency not found."
      });
    }

    res.json({
      success: true,
      agency: agencies[0]
    });

  } catch (error) {
    console.error("Get agency error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching agency."
    });
  }
});

module.exports = router;