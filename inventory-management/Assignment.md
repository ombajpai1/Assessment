# Student Debugging Assignment: Inventory Management System (MERN)

## Project overview
This project is an Inventory Management dashboard built with React, Node.js, Express, MongoDB, and Mongoose.

## Instructions
Run the application using `README.md`. Reproduce each issue, inspect the frontend and backend files, identify the root cause, and fix all five bugs.

## Issue 1 — Product name search is case-sensitive
**Problem description:** Searching by product name fails when the letter case differs.
**Reproduction steps:**
1. Add a product named `Wireless Mouse`.
2. Search for `Wireless` and note the result.
3. Clear it and search for `wireless`.
**Expected behavior:** Product name search must be case-insensitive.

## Issue 2 — SKU and category filters return incorrect results
**Problem description:** Filtering by SKU or category matches the opposite field.
**Reproduction steps:**
1. Add `Wireless Mouse` with SKU `WM-101` and Category `Peripherals`.
2. Enter `WM-101` in **Filter by SKU**.
3. Clear it and enter `Peripherals` in **Filter by category**.
**Expected behavior:** SKU filter must match `sku`, and category filter must match `category`.

## Issue 3 — Zero unit price is accepted
**Problem description:** The application accepts `0` as a product's unit price.
**Reproduction steps:**
1. Open the Add a product form and enter valid name, SKU, category, and quantity.
2. Enter `0` for Unit Price and submit.
**Expected behavior:** Both frontend and backend must reject zero and negative unit prices.

## Issue 4 — Negative stock quantity is accepted
**Problem description:** The form and API accept negative quantities (such as `-5`).
**Reproduction steps:**
1. Open the Add a product form and enter valid name, SKU, category, and unit price.
2. Enter `-5` for Quantity and submit.
**Expected behavior:** Quantity must be `0` or greater on both frontend and backend.

## Issue 5 — Updating an existing product fails
**Problem description:** Editing a product and clicking **Update Product** fails with a 404 Route not found error.
**Reproduction steps:**
1. Add a product.
2. Click **Edit**, change price or quantity, and click **Update Product**.
**Expected behavior:** The frontend must call `/api/products/:id` with `PUT`.
