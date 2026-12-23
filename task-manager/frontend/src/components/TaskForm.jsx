import { useEffect, useState } from "react";

const emptyForm = {
  title: "",
  assignee: "",
  category: "",
  estimatedHours: "",
  priority: ""
};

export default function TaskForm({ onSubmit, editingTask, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        assignee: editingTask.assignee,
        category: editingTask.category,
        estimatedHours: String(editingTask.estimatedHours),
        priority: String(editingTask.priority)
      });
      setError("");
    } else {
      setForm(emptyForm);
    }
  }, [editingTask]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (error) setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const requiredFields = ["title", "assignee", "category", "estimatedHours", "priority"];
    const hasEmptyField = requiredFields.some((field) => String(form[field]).trim() === "");

    if (hasEmptyField) {
      setError("Please fill in all five fields before saving a task.");
      return;
    }

    // BUG 3: Allows 0 estimatedHours because it checks < 0 instead of <= 0
    if (Number(form.estimatedHours) < 0 || !Number.isFinite(Number(form.estimatedHours))) {
      setError("Estimated hours must be a number greater than zero.");
      return;
    }

    // BUG 4: Missing upper bound check (Number(form.priority) > 5)
    if (!Number.isFinite(Number(form.priority)) || Number(form.priority) < 1) {
      setError("Priority must be between 1 and 5.");
      return;
    }

    try {
      await onSubmit({
        title: form.title.trim(),
        assignee: form.assignee.trim(),
        category: form.category.trim(),
        estimatedHours: Number(form.estimatedHours),
        priority: Number(form.priority)
      });
      setForm(emptyForm);
      setError("");
    } catch {
      // Parent handles API error display
    }
  }

  function handleCancel() {
    setForm(emptyForm);
    setError("");
    onCancel();
  }

  return (
    <section className="panel-card h-100">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">TASK DETAILS</span>
          <h2>{editingTask ? "Update task" : "Add a task"}</h2>
        </div>
        <span className="heading-icon"><i className="bi bi-check2-square" /></span>
      </div>

      {error && (
        <div id="error" className="alert alert-danger py-2" role="alert">
          <i className="bi bi-exclamation-circle me-2" />{error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">Task Title</label>
          <input id="title" name="title" className="form-control" placeholder="e.g. Build Login API" value={form.title} onChange={handleChange} maxLength="100" />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="assignee" className="form-label">Assignee</label>
            <input id="assignee" name="assignee" className="form-control" placeholder="e.g. Priya" value={form.assignee} onChange={handleChange} maxLength="60" />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="category" className="form-label">Category</label>
            <input id="category" name="category" className="form-control" placeholder="e.g. Backend" value={form.category} onChange={handleChange} maxLength="50" />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="estimatedHours" className="form-label">Est. Hours</label>
            <input id="estimatedHours" name="estimatedHours" type="number" min="1" step="0.5" className="form-control" placeholder="e.g. 4" value={form.estimatedHours} onChange={handleChange} />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="priority" className="form-label">Priority (1–5)</label>
            <input id="priority" name="priority" type="number" min="1" max="5" step="1" className="form-control" placeholder="e.g. 3" value={form.priority} onChange={handleChange} />
          </div>
        </div>

        <div className="d-flex gap-2 mt-2">
          <button className="btn btn-primary flex-grow-1" type="submit">
            <i className={`bi ${editingTask ? "bi-check2-circle" : "bi-plus-circle"} me-2`} />
            {editingTask ? "Update Task" : "Add Task"}
          </button>
          {editingTask && (
            <button className="btn btn-outline-secondary" type="button" onClick={handleCancel}>Cancel</button>
          )}
        </div>
      </form>
    </section>
  );
}
