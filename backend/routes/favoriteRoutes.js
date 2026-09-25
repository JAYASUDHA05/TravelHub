const express = require("express");
const pool = require("../db");

const router = express.Router();

// Get favorites for a user
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const [favorites] = await pool.query(
      `SELECT
        f.id AS favorite_id,
        d.id,
        d.name,
        d.description,
        d.image,
        d.price,
        d.rating
      FROM favorites f
      JOIN destinations d
        ON f.destination_id = d.id
      WHERE f.user_id = ?
      ORDER BY f.created_at DESC`,
      [userId]
    );

    res.json({
      success: true,
      favorites,
    });
  } catch (error) {
    console.error("Get favorites error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching favorites.",
    });
  }
});

// Add favorite
router.post("/", async (req, res) => {
  try {
    const { user_id, destination_id } = req.body;

    if (!user_id || !destination_id) {
      return res.status(400).json({
        success: false,
        message: "User ID and destination ID are required.",
      });
    }

    const [existing] = await pool.query(
      `SELECT id
       FROM favorites
       WHERE user_id = ? AND destination_id = ?`,
      [user_id, destination_id]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Destination is already in favorites.",
      });
    }

    const [result] = await pool.query(
      `INSERT INTO favorites (user_id, destination_id)
       VALUES (?, ?)`,
      [user_id, destination_id]
    );

    res.status(201).json({
      success: true,
      message: "Destination added to favorites.",
      favoriteId: result.insertId,
    });
  } catch (error) {
    console.error("Add favorite error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while adding favorite.",
    });
  }
});

// Remove favorite
router.delete("/:userId/:destinationId", async (req, res) => {
  try {
    const { userId, destinationId } = req.params;

    const [result] = await pool.query(
      `DELETE FROM favorites
       WHERE user_id = ? AND destination_id = ?`,
      [userId, destinationId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Favorite not found.",
      });
    }

    res.json({
      success: true,
      message: "Destination removed from favorites.",
    });
  } catch (error) {
    console.error("Remove favorite error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while removing favorite.",
    });
  }
});

module.exports = router;