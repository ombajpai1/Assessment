# Solutions: Library Management System (MERN)

## Issue 1 — Book title search is case-sensitive
- **File changed:** `backend/controllers/bookController.js`
- **Root cause:** `getBooks` omitted `$options: "i"` on the `title` regex.
- **Fix:**
```js
if (search.trim()) filter.title = { $regex: escapeRegex(search.trim()), $options: "i" };
```

## Issue 2 — Author and genre filters return incorrect results
- **File changed:** `backend/controllers/bookController.js`
- **Root cause:** `author` filtered `filter.genre` and `genre` filtered `filter.author`.
- **Fix:**
```js
if (author.trim()) filter.author = { $regex: `^${escapeRegex(author.trim())}$`, $options: "i" };
if (genre.trim()) filter.genre = { $regex: `^${escapeRegex(genre.trim())}$`, $options: "i" };
```

## Issue 3 — Zero copies is accepted
- **Files changed:** `frontend/src/components/BookForm.jsx`, `backend/controllers/bookController.js`, `backend/models/Book.js`
- **Root cause:** Validation checked `< 0` instead of `<= 0`, and `Book.js` had `min: 0`.
- **Fix:**
  - In `BookForm.jsx`: `if (Number(form.copies) <= 0 || !Number.isFinite(Number(form.copies)))`
  - In `bookController.js`: `if (!Number.isFinite(copies) || copies <= 0)`
  - In `Book.js`: `min: [1, "Copies must be greater than zero."]`

## Issue 4 — Rating greater than 5 is accepted
- **Files changed:** `frontend/src/components/BookForm.jsx`, `backend/controllers/bookController.js`, `backend/models/Book.js`
- **Root cause:** Upper bound `> 5` was missing.
- **Fix:**
  - In `BookForm.jsx`: `if (!Number.isFinite(Number(form.rating)) || Number(form.rating) < 0 || Number(form.rating) > 5)`
  - In `bookController.js`: `if (!Number.isFinite(rating) || rating < 0 || rating > 5)`
  - In `Book.js`: add `max: [5, "Rating cannot be greater than 5."]` to `rating`.

## Issue 5 — Deleting a book fails
- **File changed:** `frontend/src/services/bookService.js`
- **Root cause:** `deleteBook` called `/book/${id}` (singular) instead of `/books/${id}`.
- **Fix:**
```js
const response = await api.delete(`/books/${id}`);
```
