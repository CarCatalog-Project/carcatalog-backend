
process.env.DATABASE_URL =
  process.env.DATABASE_URL ||
  "postgres://carcatalog:devpassword@localhost:5432/carcatalog";

const request = require("supertest");
const app = require("../src/app");
const pool = require("../src/config/database");

describe("CarCatalog API", () => {
  beforeAll(async () => {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS cars (
        id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        brand VARCHAR(100) NOT NULL,
        model VARCHAR(100) NOT NULL,
        year INTEGER NOT NULL,
        price NUMERIC(12, 2) NOT NULL,
        fuel_type VARCHAR(50),
        transmission VARCHAR(50),
        body_type VARCHAR(50),
        image_url TEXT
      )
    `);

    await pool.query(`
      INSERT INTO cars (
        brand,
        model,
        year,
        price,
        fuel_type,
        transmission,
        body_type
      )
      SELECT
        'Hyundai',
        'Creta',
        2025,
        1500000,
        'Petrol',
        'Automatic',
        'SUV'
      WHERE NOT EXISTS (
        SELECT 1
        FROM cars
        WHERE brand = 'Hyundai'
        AND model = 'Creta'
      )
    `);
  });

  afterAll(async () => {
    await pool.end();
  });

  test("GET /health returns service health", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  test("GET /api/cars returns the car list", async () => {
    const response = await request(app).get("/api/cars");

    expect(response.statusCode).toBe(200);
    expect(response.body.count).toBeGreaterThan(0);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  test("GET /api/cars filters by brand", async () => {
    const response = await request(app).get("/api/cars?brand=hyundai");

    expect(response.statusCode).toBe(200);
    expect(
      response.body.data.some((car) => car.brand === "Hyundai")
    ).toBe(true);
  });

  test("GET /api/cars/1 returns a car", async () => {
    const response = await request(app).get("/api/cars/1");

    expect(response.statusCode).toBe(200);
    expect(response.body.data.model).toBe("Creta");
  });

  test("GET /api/cars/999 returns 404 for an unknown car", async () => {
    const response = await request(app).get("/api/cars/999");

    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe("Car not found");
  });
});
