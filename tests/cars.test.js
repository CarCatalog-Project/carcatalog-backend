const request = require("supertest");
const app = require("../src/app");

describe("CarCatalog API", () => {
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
    expect(response.body.count).toBe(1);
    expect(response.body.data[0].brand).toBe("Hyundai");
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
