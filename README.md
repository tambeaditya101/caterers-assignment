# Caterer Search

A simple catering search platform built with Node.js (Express) for the backend and Next.js for the frontend.

## Project Structure

```
├── backend/          # Express API server
│   ├── data/         # JSON data store
│   └── index.js      # API endpoints
├── frontend/         # Next.js application
│   └── src/app/
│       ├── page.tsx          # Landing page
│       └── caterers/page.tsx # Caterer search page
└── docs/
    └── problemStatement.txt
```

## Prerequisites

- Node.js (v18 or above)
- npm

## Setup

### Backend

```bash
cd backend
npm install
npm run dev
```

The API server will start at `http://localhost:3000`.

### Frontend

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start at `http://localhost:3001` (or the next available port).

## API Endpoints

| Method | Endpoint            | Description                    |
| ------ | ------------------- | ------------------------------ |
| GET    | `/api/caterers`     | Returns all caterers           |
| GET    | `/api/caterers/:id` | Returns a single caterer by ID |
| POST   | `/api/caterers`     | Creates a new caterer          |

### POST body

```json
{
  "name": "My Caterer",
  "location": "Mumbai",
  "pricePerPlate": 800,
  "cuisines": ["North Indian", "Chinese"],
  "rating": 4.5
}
```

Required fields: `name`, `location`, `pricePerPlate`, `cuisines`.
`rating` is optional (defaults to 0, must be between 0 and 5).

## Frontend Pages

- `/` — Landing page with a link to browse caterers
- `/caterers` — Search and filter caterers by name and price per plate
