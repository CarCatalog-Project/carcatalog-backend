const express = require("express");
const cors = require("cors");
const carsRouter = require("./routes/cars");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "carcatalog-backend"
  });
});

app.use("/api/cars", carsRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

module.exports = app;
