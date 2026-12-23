# Solutions: Expense Tracker System (MERN)

## Issue 1 — Expense title search is case-sensitive
- **File changed:** `backend/controllers/expenseController.js`
- **Root cause:** `getExpenses` omitted `$options: "i"` on the `title` regex.
- **Fix:**
```js
if (search.trim()) filter.title = { $regex: escapeRegex(search.trim()), $options: "i" };
```

## Issue 2 — Category and payment mode filters return wrong results
- **File changed:** `backend/controllers/expenseController.js`
- **Root cause:** `category` filtered `filter.paymentMode` and `paymentMode` filtered `filter.category`.
- **Fix:**
```js
if (category.trim()) filter.category = { $regex: `^${escapeRegex(category.trim())}$`, $options: "i" };
if (paymentMode.trim()) filter.paymentMode = { $regex: `^${escapeRegex(paymentMode.trim())}$`, $options: "i" };
```

## Issue 3 — Zero amount is accepted
- **Files changed:** `frontend/src/components/ExpenseForm.jsx`, `backend/controllers/expenseController.js`, `backend/models/Expense.js`
- **Root cause:** Validation checked `< 0` instead of `<= 0`, and `Expense.js` used `min: 0`.
- **Fix:**
  - In `ExpenseForm.jsx`: `if (Number(form.amount) <= 0 || !Number.isFinite(Number(form.amount)))`
  - In `expenseController.js`: `if (!Number.isFinite(amount) || amount <= 0)`
  - In `Expense.js`: `min: [1, "Amount must be greater than zero."]` (or a custom validator `v => v > 0`).

## Issue 4 — Missing Payment Mode / whitespace-only fields
- **Files changed:** `frontend/src/components/ExpenseForm.jsx`, `backend/controllers/expenseController.js`
- **Root cause:** `paymentMode` was missing from `requiredFields` in `ExpenseForm.jsx`, and `validateExpenseInput` used `!body[field]` instead of checking trimmed strings.
- **Fix:**
  - In `ExpenseForm.jsx`: `const requiredFields = ["title", "category", "paymentMode", "amount", "date"];`
  - In `expenseController.js`:
```js
const missing = fields.filter((field) => {
  const value = body[field];
  return value === undefined || value === null || String(value).trim() === "";
});
```

## Issue 5 — Updating an existing expense fails
- **File changed:** `frontend/src/services/expenseService.js`
- **Root cause:** `updateExpense` used `api.post(...)` instead of `api.put(...)`.
- **Fix:**
```js
const response = await api.put(`/expenses/${id}`, expense);
```
