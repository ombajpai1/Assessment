# Student Debugging Assignment: Task Manager System (MERN)

## Project overview
This project is a Task Manager dashboard built with React, Node.js, Express, MongoDB, and Mongoose.

## Instructions
Run the application using `README.md`. Reproduce each issue, inspect the frontend and backend files, identify the root cause, and fix all five bugs.

## Issue 1 — Task title search is case-sensitive
**Problem description:** Searching by task title fails when the letter case differs.
**Reproduction steps:**
1. Add a task titled `Build Login API`.
2. Search for `Login` and note the result.
3. Clear it and search for `login`.
**Expected behavior:** Title search must be case-insensitive.

## Issue 2 — Assignee and category filters return incorrect results
**Problem description:** Filtering by assignee or category matches the opposite field.
**Reproduction steps:**
1. Add `Build Login API` with Assignee `Priya` and Category `Backend`.
2. Enter `Priya` in **Filter by assignee**.
3. Clear it and enter `Backend` in **Filter by category**.
**Expected behavior:** Assignee filter must match `assignee`, and category filter must match `category`.

## Issue 3 — Zero estimated hours is accepted
**Problem description:** The application accepts `0` for estimated hours.
**Reproduction steps:**
1. Open the Add a task form and enter valid title, assignee, category, and priority.
2. Enter `0` for Est. Hours and submit.
**Expected behavior:** Both frontend and backend must reject zero and negative hours.

## Issue 4 — Priority above 5 is accepted
**Problem description:** The form and API accept priority values greater than `5` (such as `9`).
**Reproduction steps:**
1. Open the Add a task form and enter valid title, assignee, category, and hours.
2. Enter `9` for Priority and submit.
**Expected behavior:** Priority must be restricted to `1` through `5` on both frontend and backend.

## Issue 5 — Updating an existing task fails
**Problem description:** Editing a task and clicking **Update Task** fails with a 404 route error.
**Reproduction steps:**
1. Add a task.
2. Click **Edit**, update hours or priority, and click **Update Task**.
**Expected behavior:** The frontend must call `/api/tasks/:id` using `PUT`.
