import { useCallback, useEffect, useState } from "react";
import BookForm from "./components/BookForm.jsx";
import BookList from "./components/BookList.jsx";
import { createBook, deleteBook, fetchBooks, updateBook } from "./services/bookService.js";

export default function App() {
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [filters, setFilters] = useState({ search: "", author: "", genre: "" });
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [notice, setNotice] = useState("");

  const loadBooks = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchBooks(filters);
      setBooks(data);
      setPageError("");
    } catch (error) {
      setPageError(error.response?.data?.message || "Could not load books. Check that the backend and MongoDB are running.");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  async function handleSave(bookData) {
    try {
      if (editingBook) {
        await updateBook(editingBook._id, bookData);
        setNotice("Book updated successfully.");
        setEditingBook(null);
      } else {
        await createBook(bookData);
        setNotice("Book added successfully.");
      }
      await loadBooks();
    } catch (error) {
      const message = error.response?.data?.message || "Unable to save book. Please try again.";
      setPageError(message);
      throw error;
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this book?")) return;
    try {
      await deleteBook(id);
      if (editingBook?._id === id) setEditingBook(null);
      setNotice("Book deleted successfully.");
      await loadBooks();
    } catch (error) {
      setPageError(error.response?.data?.message || "Unable to delete book.");
    }
  }

  function updateFilter(event) {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container d-flex align-items-center justify-content-between">
          <a className="brand" href="#"><span className="brand-icon"><i className="bi bi-book-fill" /></span> Lib<span>Manager</span></a>
          <span className="topbar-label"><i className="bi bi-grid-1x2 me-2" />Catalog Dashboard</span>
        </div>
      </header>

      <main className="container py-4 py-lg-5">
        <section className="hero-section mb-4">
          <div>
            <span className="eyebrow text-white-50">LIBRARY CATALOG</span>
            <h1>Library Management</h1>
            <p className="mb-0">Track books, authors, genres, and available copies in one place.</p>
          </div>
          <div className="hero-icon"><i className="bi bi-book" /></div>
        </section>

        {pageError && <div className="alert alert-danger" role="alert">{pageError}</div>}
        {notice && <div className="alert alert-success alert-dismissible" role="status">{notice}<button type="button" className="btn-close" aria-label="Close" onClick={() => setNotice("")} /></div>}

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-4">
            <BookForm onSubmit={handleSave} editingBook={editingBook} onCancel={() => setEditingBook(null)} />
          </div>

          <div className="col-lg-8">
            <section className="panel-card">
              <div className="panel-heading list-heading">
                <div>
                  <span className="eyebrow">AVAILABLE BOOKS</span>
                  <h2>Books List <span className="count-badge">{books.length}</span></h2>
                </div>
                <button className="btn btn-outline-primary btn-sm" onClick={loadBooks}><i className="bi bi-arrow-clockwise me-1" />Refresh</button>
              </div>

              <div className="filter-area">
                <div className="row g-2">
                  <div className="col-md-4">
                    <div className="input-icon">
                      <i className="bi bi-search" />
                      <input className="form-control" name="search" placeholder="Search book title" value={filters.search} onChange={updateFilter} />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <input className="form-control" name="author" placeholder="Filter by author" value={filters.author} onChange={updateFilter} />
                  </div>
                  <div className="col-md-4">
                    <input className="form-control" name="genre" placeholder="Filter by genre" value={filters.genre} onChange={updateFilter} />
                  </div>
                </div>
              </div>

              <BookList books={books} loading={loading} onEdit={setEditingBook} onDelete={handleDelete} />
            </section>
          </div>
        </div>
      </main>

      <footer className="footer text-center py-4">
        <span>Library Management System · MERN Stack Practice Project</span>
      </footer>
    </div>
  );
}
