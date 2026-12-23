import { useEffect, useState } from "react";

const emptyForm = {
  title: "",
  author: "",
  genre: "",
  copies: "",
  rating: ""
};

export default function BookForm({ onSubmit, editingBook, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingBook) {
      setForm({
        title: editingBook.title,
        author: editingBook.author,
        genre: editingBook.genre,
        copies: String(editingBook.copies),
        rating: String(editingBook.rating)
      });
      setError("");
    } else {
      setForm(emptyForm);
    }
  }, [editingBook]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (error) setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const requiredFields = ["title", "author", "genre", "copies", "rating"];
    const hasEmptyField = requiredFields.some((field) => String(form[field]).trim() === "");

    if (hasEmptyField) {
      setError("Please fill in all five fields before saving a book.");
      return;
    }

    // BUG 3: Allows 0 copies because it checks < 0 instead of <= 0
    if (Number(form.copies) < 0 || !Number.isFinite(Number(form.copies))) {
      setError("Copies must be a number greater than zero.");
      return;
    }

    // BUG 4: Missing upper bound check (Number(form.rating) > 5)
    if (!Number.isFinite(Number(form.rating)) || Number(form.rating) < 0) {
      setError("Rating must be between 0 and 5.");
      return;
    }

    try {
      await onSubmit({
        title: form.title.trim(),
        author: form.author.trim(),
        genre: form.genre.trim(),
        copies: Number(form.copies),
        rating: Number(form.rating)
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
          <span className="eyebrow">BOOK DETAILS</span>
          <h2>{editingBook ? "Update book" : "Add a book"}</h2>
        </div>
        <span className="heading-icon"><i className="bi bi-book" /></span>
      </div>

      {error && (
        <div id="error" className="alert alert-danger py-2" role="alert">
          <i className="bi bi-exclamation-circle me-2" />{error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">Book Title</label>
          <input id="title" name="title" className="form-control" placeholder="e.g. Clean Code" value={form.title} onChange={handleChange} maxLength="100" />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="author" className="form-label">Author</label>
            <input id="author" name="author" className="form-control" placeholder="e.g. Robert Martin" value={form.author} onChange={handleChange} maxLength="80" />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="genre" className="form-label">Genre</label>
            <input id="genre" name="genre" className="form-control" placeholder="e.g. Software" value={form.genre} onChange={handleChange} maxLength="50" />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="copies" className="form-label">Copies</label>
            <input id="copies" name="copies" type="number" min="1" step="1" className="form-control" placeholder="e.g. 5" value={form.copies} onChange={handleChange} />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="rating" className="form-label">Rating (0–5)</label>
            <input id="rating" name="rating" type="number" min="0" max="5" step="0.1" className="form-control" placeholder="e.g. 4.8" value={form.rating} onChange={handleChange} />
          </div>
        </div>

        <div className="d-flex gap-2 mt-2">
          <button className="btn btn-primary flex-grow-1" type="submit">
            <i className={`bi ${editingBook ? "bi-check2-circle" : "bi-plus-circle"} me-2`} />
            {editingBook ? "Update Book" : "Add Book"}
          </button>
          {editingBook && (
            <button className="btn btn-outline-secondary" type="button" onClick={handleCancel}>Cancel</button>
          )}
        </div>
      </form>
    </section>
  );
}
