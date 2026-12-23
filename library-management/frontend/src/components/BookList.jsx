function BookCard({ book, onEdit, onDelete }) {
  return (
    <article className="item-card">
      <div className="item-mark"><i className="bi bi-book-half" /></div>
      <div className="item-main">
        <div className="d-flex justify-content-between align-items-start gap-2 flex-wrap">
          <div>
            <h3>{book.title}</h3>
            <div className="meta-line">
              <span>{book.author}</span>
              <i className="bi bi-dot" />
              <span>{book.genre}</span>
            </div>
          </div>
          <span className="badge-pill"><i className="bi bi-star-fill me-1" />{Number(book.rating).toFixed(1)}</span>
        </div>
        <div className="item-bottom">
          <strong className="item-metric">{book.copies} {book.copies === 1 ? "copy" : "copies"}</strong>
          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-light action-button" onClick={() => onEdit(book)} aria-label={`Edit ${book.title}`}><i className="bi bi-pencil-square me-1" />Edit</button>
            <button className="btn btn-sm btn-outline-danger action-button" onClick={() => onDelete(book._id)} aria-label={`Delete ${book.title}`}><i className="bi bi-trash me-1" />Delete</button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function BookList({ books, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="empty-state"><div className="spinner-border text-primary" role="status" /><p className="mt-3 mb-0">Loading books...</p></div>;
  }

  if (!books.length) {
    return (
      <div className="empty-state">
        <i className="bi bi-book display-5" />
        <h3 className="mt-3">No books found</h3>
        <p className="text-secondary mb-0">Add a book using the form or change your search filters.</p>
      </div>
    );
  }

  return (
    <div className="item-list">
      {books.map((book) => (
        <BookCard key={book._id} book={book} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
