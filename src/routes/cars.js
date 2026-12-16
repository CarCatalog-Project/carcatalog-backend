const express = require("express");
const cars = require("../data/cars");

const router = express.Router();

// GET /api/cars - return all cars, with optional brand filtering.
router.get("/", (req, res) => {
  const { brand } = req.query;

  const results = brand
    ? cars.filter((car) =>
        car.brand.toLowerCase().includes(String(brand).toLowerCase())
      )
    : cars;

  res.status(200).json({
    count: results.length,
    data: results
  });
});

// GET /api/cars/:id - return one car.
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: "Car ID must be a positive integer" });
  }

  const car = cars.find((item) => item.id === id);

  if (!car) {
    return res.status(404).json({ message: "Car not found" });
  }

  return res.status(200).json({ data: car });
});

module.exports = router;
