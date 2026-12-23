# Expense Tracker System (MERN) — Debugging Practice

A full-stack Expense Tracker built with MongoDB, Express, React, Node.js, Mongoose, Axios, and Bootstrap.

Read `Assignment.md` for the five reported issues to debug. Check `solution.md` only after attempting the fixes yourself.

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- MongoDB running locally (`mongodb://127.0.0.1:27017/expense_tracker`) or MongoDB Atlas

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
| GET | `/api/expenses` | List expenses (`search`, `category`, `paymentMode` query params) |
| GET | `/api/expenses/:id` | Get one expense |
| POST | `/api/expenses` | Create an expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |
