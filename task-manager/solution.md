# Solutions: Task Manager System (MERN)

## Issue 1 — Task title search is case-sensitive
- **File changed:** `backend/controllers/taskController.js`
- **Root cause:** `getTasks` omitted `$options: "i"` on the `title` regex.
- **Fix:**
```js
if (search.trim()) filter.title = { $regex: escapeRegex(search.trim()), $options: "i" };
```

## Issue 2 — Assignee and category filters return incorrect results
- **File changed:** `backend/controllers/taskController.js`
- **Root cause:** `assignee` filtered `filter.category` and `category` filtered `filter.assignee`.
- **Fix:**
```js
if (assignee.trim()) filter.assignee = { $regex: `^${escapeRegex(assignee.trim())}$`, $options: "i" };
if (category.trim()) filter.category = { $regex: `^${escapeRegex(category.trim())}$`, $options: "i" };
```

## Issue 3 — Zero estimated hours is accepted
- **Files changed:** `frontend/src/components/TaskForm.jsx`, `backend/controllers/taskController.js`, `backend/models/Task.js`
- **Root cause:** Validation checked `< 0` instead of `<= 0`, and `Task.js` had `min: 0`.
- **Fix:**
  - In `TaskForm.jsx`: `if (Number(form.estimatedHours) <= 0 || !Number.isFinite(Number(form.estimatedHours)))`
  - In `taskController.js`: `if (!Number.isFinite(estimatedHours) || estimatedHours <= 0)`
  - In `Task.js`: `min: [0.5, "Estimated hours must be greater than zero."]` (or a custom validator `v => v > 0`).

## Issue 4 — Priority above 5 is accepted
- **Files changed:** `frontend/src/components/TaskForm.jsx`, `backend/controllers/taskController.js`, `backend/models/Task.js`
- **Root cause:** Upper bound `> 5` was missing.
- **Fix:**
  - In `TaskForm.jsx`: `if (!Number.isFinite(Number(form.priority)) || Number(form.priority) < 1 || Number(form.priority) > 5)`
  - In `taskController.js`: `if (!Number.isFinite(priority) || priority < 1 || priority > 5)`
  - In `Task.js`: add `max: [5, "Priority cannot exceed 5."]` to `priority`.

## Issue 5 — Updating an existing task fails
- **File changed:** `frontend/src/services/taskService.js`
- **Root cause:** `updateTask` used `api.patch(...)` instead of `api.put(...)`.
- **Fix:**
```js
const response = await api.put(`/tasks/${id}`, task);
```
