# Inventory Management System (MERN) — Debugging Practice

A full-stack Inventory Management System built with MongoDB, Express, React, Node.js, Mongoose, Axios, and Bootstrap.

Read `Assignment.md` for the five reported issues to debug. Check `solution.md` only after attempting the fixes yourself.

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- MongoDB running locally (`mongodb://127.0.0.1:27017/inventory_management`) or MongoDB Atlas

## Setup & Run

### 1. Backend
```powershell
cd backend
Copy-Item .env.example .env   # Already created, edit if needed
npm install
npm run dev
```
API runs at `http://localhost:5000` (health check: `http://localhost:5000/api/health`).

### 2. Frontend
```powershell
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

## API Endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | List products (`search`, `sku`, `category` query params) |
| GET | `/api/products/:id` | Get one product |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |
