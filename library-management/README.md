# Library Management System (MERN) — Debugging Practice

A full-stack Library Management System built with MongoDB, Express, React, Node.js, Mongoose, Axios, and Bootstrap.

Read `Assignment.md` for the five reported issues to debug. Check `solution.md` only after attempting the fixes yourself.

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- MongoDB running locally (`mongodb://127.0.0.1:27017/library_management`) or MongoDB Atlas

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
| GET | `/api/books` | List books (`search`, `author`, `genre` query params) |
| GET | `/api/books/:id` | Get one book |
| POST | `/api/books` | Create a book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |
