# Solutions: Student Management System (MERN)

## Issue 1 — Student name search is case-sensitive
- **File changed:** `backend/controllers/studentController.js`
- **Root cause:** `getStudents` used `{ $regex: escapeRegex(search.trim()) }` without `$options: "i"`.
- **Fix:**
```js
if (search.trim()) filter.name = { $regex: escapeRegex(search.trim()), $options: "i" };
```

## Issue 2 — Course and department filters return incorrect results
- **File changed:** `backend/controllers/studentController.js`
- **Root cause:** `course` was assigned to `filter.department` and `department` was assigned to `filter.course`.
- **Fix:**
```js
if (course.trim()) filter.course = { $regex: `^${escapeRegex(course.trim())}$`, $options: "i" };
if (department.trim()) filter.department = { $regex: `^${escapeRegex(department.trim())}$`, $options: "i" };
```

## Issue 3 — CGPA above 10 is accepted
- **Files changed:** `frontend/src/components/StudentForm.jsx`, `backend/controllers/studentController.js`, `backend/models/Student.js`
- **Root cause:** Upper bound `> 10` was missing in client validation, server validation, and Mongoose schema.
- **Fix:**
  - In `StudentForm.jsx`: `if (!Number.isFinite(Number(form.cgpa)) || Number(form.cgpa) < 0 || Number(form.cgpa) > 10)`
  - In `studentController.js`: `if (!Number.isFinite(cgpa) || cgpa < 0 || cgpa > 10)`
  - In `Student.js`: add `max: [10, "CGPA cannot exceed 10."]` to `cgpa`.

## Issue 4 — Zero fees is accepted
- **Files changed:** `frontend/src/components/StudentForm.jsx`, `backend/controllers/studentController.js`, `backend/models/Student.js`
- **Root cause:** Validation checked `< 0` instead of `<= 0`, and `Student.js` used `min: 0`.
- **Fix:**
  - In `StudentForm.jsx`: `if (Number(form.fees) <= 0 || !Number.isFinite(Number(form.fees)))`
  - In `studentController.js`: `if (!Number.isFinite(fees) || fees <= 0)`
  - In `Student.js`: change `min: [0, ...]` to `min: [1, "Fees must be greater than zero."]` (or a custom validator `v => v > 0`).

## Issue 5 — Updating an existing student fails
- **File changed:** `frontend/src/services/studentService.js`
- **Root cause:** `updateStudent` sent `api.patch(...)`, whereas `studentRoutes.js` only defines `.put(updateStudent)`.
- **Fix:**
```js
const response = await api.put(`/students/${id}`, student);
```
