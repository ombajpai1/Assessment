# Student Debugging Assignment: Student Management System (MERN)

## Project overview
This project is a Student Management dashboard built with React, Node.js, Express, MongoDB, and Mongoose. It allows users to add, view, edit, delete, search, and filter student records.

## Instructions
Run the application using `README.md`. Reproduce each issue below, inspect the frontend and backend files, identify the root cause, and fix all five bugs without rewriting the application.

## Issue 1 — Student name search is case-sensitive
**Problem description:** Searching by student name fails to match records when the letter case differs from the stored name.
**Reproduction steps:**
1. Add a student named `Aarav Sharma`.
2. Search for `Aarav` and note the result.
3. Clear the search box and enter `aarav`.
**Expected behavior:** Name search must be case-insensitive.

## Issue 2 — Course and department filters return incorrect results
**Problem description:** Filtering by course or department returns records matching the opposite field.
**Reproduction steps:**
1. Add `Aarav Sharma` with Course `B.Tech` and Department `Computer Science`.
2. Enter `B.Tech` in the **Filter by course** input.
3. Clear it and enter `Computer Science` in the **Filter by department** input.
**Expected behavior:** The course filter must match `course`, and the department filter must match `department`.

## Issue 3 — CGPA above 10 is accepted
**Problem description:** The form and API allow saving a student with a CGPA greater than `10` (e.g. `12.5`).
**Reproduction steps:**
1. Open the Add a student form.
2. Enter valid name, course, department, and fees.
3. Enter `12.5` as CGPA and submit.
**Expected behavior:** Both frontend and backend must reject any CGPA below `0` or above `10`.

## Issue 4 — Zero fees is accepted
**Problem description:** The application accepts `0` for fees even though fees must be strictly greater than zero.
**Reproduction steps:**
1. Open the Add a student form.
2. Enter valid name, course, department, and CGPA.
3. Enter `0` as Fees and submit.
**Expected behavior:** Frontend, controller validation, and Mongoose schema must reject zero and negative fees.

## Issue 5 — Updating an existing student fails
**Problem description:** Editing and submitting an existing student record fails with a 404 route error.
**Reproduction steps:**
1. Add a student.
2. Click **Edit**, change their fees or CGPA, and click **Update Student**.
**Expected behavior:** The frontend must call the backend update endpoint using the HTTP method supported by the API (`PUT`), saving the updated record.
