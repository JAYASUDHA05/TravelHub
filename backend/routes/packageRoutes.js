const express = require("express");
const pool = require("../db");

const router = express.Router();

// Get all packages
router.get("/", async (req, res) => {
  try {
    const [packages] = await pool.query(`
      SELECT
        p.id,
        p.title,
        p.duration,
        p.price,
        p.rating,
        p.hotel,
        p.meals,
        p.transport,
        p.pickup_drop,
        p.inclusions,
        p.exclusions,
        p.itinerary,
        a.id AS agency_id,
        a.name AS agency,
        d.id AS destination_id,
        d.name AS destination
      FROM packages p
      JOIN agencies a ON p.agency_id = a.id
      JOIN destinations d ON p.destination_id = d.id
      ORDER BY p.id
    `);

    res.json({
      success: true,
      packages
    });

  } catch (error) {
    console.error("Get packages error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching packages."
    });
  }
});

// Get packages for a specific destination
router.get("/destination/:destinationId", async (req, res) => {
  try {
    const { destinationId } = req.params;

    const [packages] = await pool.query(`
      SELECT
        p.id,
        p.title,
        p.duration,
        p.price,
        p.rating,
        p.hotel,
        p.meals,
        p.transport,
        p.pickup_drop,
        p.inclusions,
        p.exclusions,
        p.itinerary,
        a.id AS agency_id,
        a.name AS agency,
        d.id AS destination_id,
        d.name AS destination
      FROM packages p
      JOIN agencies a ON p.agency_id = a.id
      JOIN destinations d ON p.destination_id = d.id
      WHERE p.destination_id = ?
      ORDER BY p.id
    `, [destinationId]);

    res.json({
      success: true,
      packages
    });

  } catch (error) {
    console.error("Get destination packages error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching destination packages."
    });
  }
});

// Get one package by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [packages] = await pool.query(`
      SELECT
        p.id,
        p.title,
        p.duration,
        p.price,
        p.rating,
        p.hotel,
        p.meals,
        p.transport,
        p.pickup_drop,
        p.inclusions,
        p.exclusions,
        p.itinerary,
        a.id AS agency_id,
        a.name AS agency,
        d.id AS destination_id,
        d.name AS destination
      FROM packages p
      JOIN agencies a ON p.agency_id = a.id
      JOIN destinations d ON p.destination_id = d.id
      WHERE p.id = ?
    `, [id]);

    if (packages.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Package not found."
      });
    }

    res.json({
      success: true,
      package: packages[0]
    });

  } catch (error) {
    console.error("Get package error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching package."
    });
  }
});

module.exports = router;