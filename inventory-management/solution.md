# Solutions: Inventory Management System (MERN)

## Issue 1 — Product name search is case-sensitive
- **File changed:** `backend/controllers/productController.js`
- **Root cause:** `getProducts` omitted `$options: "i"` on the `name` regex.
- **Fix:**
```js
if (search.trim()) filter.name = { $regex: escapeRegex(search.trim()), $options: "i" };
```

## Issue 2 — SKU and category filters return incorrect results
- **File changed:** `backend/controllers/productController.js`
- **Root cause:** `sku` filtered `filter.category` and `category` filtered `filter.sku`.
- **Fix:**
```js
if (sku.trim()) filter.sku = { $regex: `^${escapeRegex(sku.trim())}$`, $options: "i" };
if (category.trim()) filter.category = { $regex: `^${escapeRegex(category.trim())}$`, $options: "i" };
```

## Issue 3 — Zero unit price is accepted
- **Files changed:** `frontend/src/components/ProductForm.jsx`, `backend/controllers/productController.js`, `backend/models/Product.js`
- **Root cause:** Validation checked `< 0` instead of `<= 0`, and `Product.js` had `min: 0`.
- **Fix:**
  - In `ProductForm.jsx`: `if (Number(form.unitPrice) <= 0 || !Number.isFinite(Number(form.unitPrice)))`
  - In `productController.js`: `if (!Number.isFinite(unitPrice) || unitPrice <= 0)`
  - In `Product.js`: `min: [1, "Unit price must be greater than zero."]` (or a custom validator `v => v > 0`).

## Issue 4 — Negative stock quantity is accepted
- **Files changed:** `frontend/src/components/ProductForm.jsx`, `backend/controllers/productController.js`, `backend/models/Product.js`
- **Root cause:** Lower bound `< 0` check was missing.
- **Fix:**
  - In `ProductForm.jsx`: `if (!Number.isFinite(Number(form.quantity)) || Number(form.quantity) < 0)`
  - In `productController.js`: `if (!Number.isFinite(quantity) || quantity < 0)`
  - In `Product.js`: add `min: [0, "Quantity cannot be negative."]` to `quantity`.

## Issue 5 — Updating an existing product fails
- **File changed:** `frontend/src/services/productService.js`
- **Root cause:** `updateProduct` called `/product/${id}` (singular) instead of `/products/${id}`.
- **Fix:**
```js
const response = await api.put(`/products/${id}`, product);
```
