import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  sku: "",
  category: "",
  unitPrice: "",
  quantity: ""
};

export default function ProductForm({ onSubmit, editingProduct, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingProduct) {
      setForm({
        name: editingProduct.name,
        sku: editingProduct.sku,
        category: editingProduct.category,
        unitPrice: String(editingProduct.unitPrice),
        quantity: String(editingProduct.quantity)
      });
      setError("");
    } else {
      setForm(emptyForm);
    }
  }, [editingProduct]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (error) setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const requiredFields = ["name", "sku", "category", "unitPrice", "quantity"];
    const hasEmptyField = requiredFields.some((field) => String(form[field]).trim() === "");

    if (hasEmptyField) {
      setError("Please fill in all five fields before saving a product.");
      return;
    }

    // BUG 3: Allows 0 unitPrice because it checks < 0 instead of <= 0
    if (Number(form.unitPrice) < 0 || !Number.isFinite(Number(form.unitPrice))) {
      setError("Unit price must be a number greater than zero.");
      return;
    }

    // BUG 4: Missing negative quantity check (Number(form.quantity) < 0)
    if (!Number.isFinite(Number(form.quantity))) {
      setError("Quantity must be a valid non-negative number.");
      return;
    }

    try {
      await onSubmit({
        name: form.name.trim(),
        sku: form.sku.trim(),
        category: form.category.trim(),
        unitPrice: Number(form.unitPrice),
        quantity: Number(form.quantity)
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
          <span className="eyebrow">PRODUCT DETAILS</span>
          <h2>{editingProduct ? "Update product" : "Add a product"}</h2>
        </div>
        <span className="heading-icon"><i className="bi bi-box-seam" /></span>
      </div>

      {error && (
        <div id="error" className="alert alert-danger py-2" role="alert">
          <i className="bi bi-exclamation-circle me-2" />{error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Product Name</label>
          <input id="name" name="name" className="form-control" placeholder="e.g. Wireless Mouse" value={form.name} onChange={handleChange} maxLength="80" />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="sku" className="form-label">SKU</label>
            <input id="sku" name="sku" className="form-control" placeholder="e.g. WM-101" value={form.sku} onChange={handleChange} maxLength="40" />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="category" className="form-label">Category</label>
            <input id="category" name="category" className="form-control" placeholder="e.g. Peripherals" value={form.category} onChange={handleChange} maxLength="50" />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="unitPrice" className="form-label">Unit Price (₹)</label>
            <input id="unitPrice" name="unitPrice" type="number" min="1" step="0.01" className="form-control" placeholder="e.g. 1299" value={form.unitPrice} onChange={handleChange} />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="quantity" className="form-label">Quantity</label>
            <input id="quantity" name="quantity" type="number" min="0" step="1" className="form-control" placeholder="e.g. 25" value={form.quantity} onChange={handleChange} />
          </div>
        </div>

        <div className="d-flex gap-2 mt-2">
          <button className="btn btn-primary flex-grow-1" type="submit">
            <i className={`bi ${editingProduct ? "bi-check2-circle" : "bi-plus-circle"} me-2`} />
            {editingProduct ? "Update Product" : "Add Product"}
          </button>
          {editingProduct && (
            <button className="btn btn-outline-secondary" type="button" onClick={handleCancel}>Cancel</button>
          )}
        </div>
      </form>
    </section>
  );
}
