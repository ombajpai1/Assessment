import { useEffect, useState } from "react";

const emptyForm = {
  title: "",
  category: "",
  paymentMode: "",
  amount: "",
  date: ""
};

export default function ExpenseForm({ onSubmit, editingExpense, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingExpense) {
      setForm({
        title: editingExpense.title,
        category: editingExpense.category,
        paymentMode: editingExpense.paymentMode,
        amount: String(editingExpense.amount),
        date: editingExpense.date
      });
      setError("");
    } else {
      setForm(emptyForm);
    }
  }, [editingExpense]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (error) setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // BUG 4: paymentMode is omitted from requiredFields
    const requiredFields = ["title", "category", "amount", "date"];
    const hasEmptyField = requiredFields.some((field) => String(form[field]).trim() === "");

    if (hasEmptyField) {
      setError("Please fill in all five fields before saving an expense.");
      return;
    }

    // BUG 3: Allows 0 amount because it checks < 0 instead of <= 0
    if (Number(form.amount) < 0 || !Number.isFinite(Number(form.amount))) {
      setError("Amount must be a number greater than zero.");
      return;
    }

    try {
      await onSubmit({
        title: form.title.trim(),
        category: form.category.trim(),
        paymentMode: form.paymentMode.trim(),
        amount: Number(form.amount),
        date: form.date.trim()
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
          <span className="eyebrow">EXPENSE DETAILS</span>
          <h2>{editingExpense ? "Update expense" : "Add an expense"}</h2>
        </div>
        <span className="heading-icon"><i className="bi bi-wallet2" /></span>
      </div>

      {error && (
        <div id="error" className="alert alert-danger py-2" role="alert">
          <i className="bi bi-exclamation-circle me-2" />{error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">Expense Title</label>
          <input id="title" name="title" className="form-control" placeholder="e.g. Team Lunch" value={form.title} onChange={handleChange} maxLength="80" />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="category" className="form-label">Category</label>
            <input id="category" name="category" className="form-control" placeholder="e.g. Food" value={form.category} onChange={handleChange} maxLength="50" />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="paymentMode" className="form-label">Payment Mode</label>
            <input id="paymentMode" name="paymentMode" className="form-control" placeholder="e.g. UPI" value={form.paymentMode} onChange={handleChange} maxLength="40" />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="amount" className="form-label">Amount (₹)</label>
            <input id="amount" name="amount" type="number" min="1" step="0.01" className="form-control" placeholder="e.g. 650" value={form.amount} onChange={handleChange} />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="date" className="form-label">Date</label>
            <input id="date" name="date" type="date" className="form-control" value={form.date} onChange={handleChange} />
          </div>
        </div>

        <div className="d-flex gap-2 mt-2">
          <button className="btn btn-primary flex-grow-1" type="submit">
            <i className={`bi ${editingExpense ? "bi-check2-circle" : "bi-plus-circle"} me-2`} />
            {editingExpense ? "Update Expense" : "Add Expense"}
          </button>
          {editingExpense && (
            <button className="btn btn-outline-secondary" type="button" onClick={handleCancel}>Cancel</button>
          )}
        </div>
      </form>
    </section>
  );
}
