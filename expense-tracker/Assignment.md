# Student Debugging Assignment: Expense Tracker System (MERN)

## Project overview
This project is an Expense Tracker dashboard built with React, Node.js, Express, MongoDB, and Mongoose.

## Instructions
Run the application using `README.md`. Reproduce each issue, inspect the frontend and backend files, identify the root cause, and fix all five bugs.

## Issue 1 — Expense title search is case-sensitive
**Problem description:** Searching by expense title fails when the letter case does not match.
**Reproduction steps:**
1. Add an expense titled `Team Lunch`.
2. Search for `Team` and note the result.
3. Clear it and search for `team`.
**Expected behavior:** Title search must be case-insensitive.

## Issue 2 — Category and payment mode filters return wrong results
**Problem description:** Filtering by category or payment mode queries the opposite field.
**Reproduction steps:**
1. Add `Team Lunch` with Category `Food` and Payment Mode `UPI`.
2. Enter `Food` in **Filter by category**.
3. Clear it and enter `UPI` in **Filter by payment mode**.
**Expected behavior:** Category filter must match `category`, and payment mode filter must match `paymentMode`.

## Issue 3 — Zero amount is accepted
**Problem description:** The application accepts `0` as an expense amount.
**Reproduction steps:**
1. Open the Add an expense form and enter valid title, category, payment mode, and date.
2. Enter `0` for Amount and submit.
**Expected behavior:** Both frontend and backend must reject zero and negative amounts.

## Issue 4 — Missing Payment Mode passes client validation & whitespace passes API validation
**Problem description:** Submitting the form with an empty Payment Mode is not caught by `ExpenseForm.jsx`, and sending whitespace-only strings to the API bypasses `validateExpenseInput`.
**Reproduction steps:**
1. Leave Payment Mode blank in the form and submit.
2. Send a POST request with `"title": "   "` to `/api/expenses`.
**Expected behavior:** Both frontend and backend must reject blank or whitespace-only values for all five fields.

## Issue 5 — Updating an existing expense fails
**Problem description:** Editing an expense and clicking **Update Expense** fails with a 404 route error.
**Reproduction steps:**
1. Add an expense.
2. Click **Edit**, change the amount, and click **Update Expense**.
**Expected behavior:** The frontend must send a `PUT` request to `/api/expenses/:id` and save the changes.
