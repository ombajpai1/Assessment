function ExpenseCard({ expense, onEdit, onDelete }) {
  return (
    <article className="item-card">
      <div className="item-mark"><i className="bi bi-receipt" /></div>
      <div className="item-main">
        <div className="d-flex justify-content-between align-items-start gap-2 flex-wrap">
          <div>
            <h3>{expense.title}</h3>
            <div className="meta-line">
              <span>{expense.category}</span>
              <i className="bi bi-dot" />
              <span>{expense.paymentMode}</span>
            </div>
          </div>
          <span className="badge-pill"><i className="bi bi-calendar-event me-1" />{expense.date}</span>
        </div>
        <div className="item-bottom">
          <strong className="item-metric">₹{Number(expense.amount).toLocaleString("en-IN")}</strong>
          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-light action-button" onClick={() => onEdit(expense)} aria-label={`Edit ${expense.title}`}><i className="bi bi-pencil-square me-1" />Edit</button>
            <button className="btn btn-sm btn-outline-danger action-button" onClick={() => onDelete(expense._id)} aria-label={`Delete ${expense.title}`}><i className="bi bi-trash me-1" />Delete</button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ExpenseList({ expenses, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="empty-state"><div className="spinner-border text-primary" role="status" /><p className="mt-3 mb-0">Loading expenses...</p></div>;
  }

  if (!expenses.length) {
    return (
      <div className="empty-state">
        <i className="bi bi-wallet2 display-5" />
        <h3 className="mt-3">No expenses found</h3>
        <p className="text-secondary mb-0">Add an expense using the form or change your search filters.</p>
      </div>
    );
  }

  return (
    <div className="item-list">
      {expenses.map((expense) => (
        <ExpenseCard key={expense._id} expense={expense} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
