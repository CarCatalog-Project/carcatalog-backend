
const express = require("express");
const pool = require("../config/database");

const router = express.Router();

// GET /api/cars - Fetch all cars
router.get("/", async (req, res, next) => {
  try {
    const { brand } = req.query;

    let query = `
      SELECT
        id,
        brand,
        model,
        year,
        price::float8 AS price,
        fuel_type AS "fuelType",
        transmission,
        body_type AS "bodyType",
        image_url AS "imageUrl"
      FROM cars
    `;

    const values = [];

    if (brand) {
      query += ` WHERE brand ILIKE $1`;
      values.push(`%${brand}%`);
    }

    query += ` ORDER BY id ASC`;

    const result = await pool.query(query, values);

    res.status(200).json({
      count: result.rows.length,
      data: result.rows
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/cars/:id - Fetch one car
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        message: "Car ID must be a positive integer"
      });
    }

    const result = await pool.query(
      `SELECT
        id,
        brand,
        model,
        year,
        price::float8 AS price,
        fuel_type AS "fuelType",
        transmission,
        body_type AS "bodyType",
        image_url AS "imageUrl"
       FROM cars
       WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Car not found"
      });
    }

    return res.status(200).json({
      data: result.rows[0]
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
