import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  course: "",
  department: "",
  fees: "",
  cgpa: ""
};

export default function StudentForm({ onSubmit, editingStudent, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setForm({
        name: editingStudent.name,
        course: editingStudent.course,
        department: editingStudent.department,
        fees: String(editingStudent.fees),
        cgpa: String(editingStudent.cgpa)
      });
      setError("");
    } else {
      setForm(emptyForm);
    }
  }, [editingStudent]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (error) setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const requiredFields = ["name", "course", "department", "fees", "cgpa"];
    const hasEmptyField = requiredFields.some((field) => String(form[field]).trim() === "");

    if (hasEmptyField) {
      setError("Please fill in all five fields before saving a student.");
      return;
    }

    // BUG 4: Allows 0 fees because it checks < 0 instead of <= 0
    if (Number(form.fees) < 0 || !Number.isFinite(Number(form.fees))) {
      setError("Fees must be a number greater than zero.");
      return;
    }

    // BUG 3: Missing upper bound check (Number(form.cgpa) > 10)
    if (!Number.isFinite(Number(form.cgpa)) || Number(form.cgpa) < 0) {
      setError("CGPA must be between 0 and 10.");
      return;
    }

    try {
      await onSubmit({
        name: form.name.trim(),
        course: form.course.trim(),
        department: form.department.trim(),
        fees: Number(form.fees),
        cgpa: Number(form.cgpa)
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
          <span className="eyebrow">STUDENT DETAILS</span>
          <h2>{editingStudent ? "Update student" : "Add a student"}</h2>
        </div>
        <span className="heading-icon"><i className="bi bi-mortarboard" /></span>
      </div>

      {error && (
        <div id="error" className="alert alert-danger py-2" role="alert">
          <i className="bi bi-exclamation-circle me-2" />{error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Student Name</label>
          <input id="name" name="name" className="form-control" placeholder="e.g. Aarav Sharma" value={form.name} onChange={handleChange} maxLength="80" />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="course" className="form-label">Course</label>
            <input id="course" name="course" className="form-control" placeholder="e.g. B.Tech" value={form.course} onChange={handleChange} maxLength="60" />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="department" className="form-label">Department</label>
            <input id="department" name="department" className="form-control" placeholder="e.g. Computer Science" value={form.department} onChange={handleChange} maxLength="60" />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="fees" className="form-label">Fees (₹)</label>
            <input id="fees" name="fees" type="number" min="1" step="0.01" className="form-control" placeholder="e.g. 75000" value={form.fees} onChange={handleChange} />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="cgpa" className="form-label">CGPA (0–10)</label>
            <input id="cgpa" name="cgpa" type="number" min="0" max="10" step="0.1" className="form-control" placeholder="e.g. 8.7" value={form.cgpa} onChange={handleChange} />
          </div>
        </div>

        <div className="d-flex gap-2 mt-2">
          <button className="btn btn-primary flex-grow-1" type="submit">
            <i className={`bi ${editingStudent ? "bi-check2-circle" : "bi-plus-circle"} me-2`} />
            {editingStudent ? "Update Student" : "Add Student"}
          </button>
          {editingStudent && (
            <button className="btn btn-outline-secondary" type="button" onClick={handleCancel}>Cancel</button>
          )}
        </div>
      </form>
    </section>
  );
}
