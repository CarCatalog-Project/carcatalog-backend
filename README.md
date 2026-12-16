# CarCatalog Backend

A beginner-friendly REST API for the CarCatalog portfolio project.

## Requirements
- Node.js 20 or newer
- npm

## Run locally

```bash
npm install
npm start
```

The API runs at `http://localhost:3001`.

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/api/cars` | List all cars |
| GET | `/api/cars?brand=Hyundai` | Filter by brand |
| GET | `/api/cars/:id` | Get one car |

## Run automated tests

```bash
npm test
```

## Development note

The API currently uses temporary in-memory sample data so we can first learn
GitHub Actions CI and Docker without requiring a database server. PostgreSQL
integration will be added in a later project stage.
