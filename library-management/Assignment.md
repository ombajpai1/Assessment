# Student Debugging Assignment: Library Management System (MERN)

## Project overview
This project is a Library Management dashboard built with React, Node.js, Express, MongoDB, and Mongoose.

## Instructions
Run the application using `README.md`. Reproduce each issue, inspect the frontend and backend files, identify the root cause, and fix all five bugs.

## Issue 1 — Book title search is case-sensitive
**Problem description:** Searching by book title does not return matches when the letter case differs.
**Reproduction steps:**
1. Add a book titled `Clean Code`.
2. Search for `Clean` and note the result.
3. Clear the search box and enter `clean`.
**Expected behavior:** Title search must be case-insensitive.

## Issue 2 — Author and genre filters return incorrect results
**Problem description:** Filtering by author or genre matches the wrong field.
**Reproduction steps:**
1. Add `Clean Code` with Author `Robert Martin` and Genre `Software`.
2. Enter `Robert Martin` in **Filter by author**.
3. Clear it and enter `Software` in **Filter by genre**.
**Expected behavior:** Author filter must match `author`, and genre filter must match `genre`.

## Issue 3 — Zero copies is accepted
**Problem description:** The application allows saving a book with `0` copies.
**Reproduction steps:**
1. Open the Add a book form and enter valid title, author, genre, and rating.
2. Enter `0` for Copies and submit.
**Expected behavior:** Both frontend and backend must reject `0` and negative copy counts.

## Issue 4 — Rating greater than 5 is accepted
**Problem description:** The form and API accept ratings above `5` (such as `8.5`).
**Reproduction steps:**
1. Open the Add a book form and enter valid title, author, genre, and copies.
2. Enter `8.5` for Rating and submit.
**Expected behavior:** Rating must be restricted to `0` through `5` on both frontend and backend.

## Issue 5 — Deleting a book fails
**Problem description:** Clicking Delete and confirming fails with a 404 Route not found error.
**Reproduction steps:**
1. Add a book.
2. Click **Delete** and confirm the prompt.
**Expected behavior:** The frontend must call `/api/books/:id` with `DELETE` and remove the record.
