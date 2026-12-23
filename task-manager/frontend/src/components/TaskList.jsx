function TaskCard({ task, onEdit, onDelete }) {
  return (
    <article className="item-card">
      <div className="item-mark"><i className="bi bi-list-check" /></div>
      <div className="item-main">
        <div className="d-flex justify-content-between align-items-start gap-2 flex-wrap">
          <div>
            <h3>{task.title}</h3>
            <div className="meta-line">
              <span>{task.assignee}</span>
              <i className="bi bi-dot" />
              <span>{task.category}</span>
            </div>
          </div>
          <span className="badge-pill"><i className="bi bi-flag-fill me-1" />Priority {task.priority}</span>
        </div>
        <div className="item-bottom">
          <strong className="item-metric">{task.estimatedHours} hrs</strong>
          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-light action-button" onClick={() => onEdit(task)} aria-label={`Edit ${task.title}`}><i className="bi bi-pencil-square me-1" />Edit</button>
            <button className="btn btn-sm btn-outline-danger action-button" onClick={() => onDelete(task._id)} aria-label={`Delete ${task.title}`}><i className="bi bi-trash me-1" />Delete</button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function TaskList({ tasks, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="empty-state"><div className="spinner-border text-primary" role="status" /><p className="mt-3 mb-0">Loading tasks...</p></div>;
  }

  if (!tasks.length) {
    return (
      <div className="empty-state">
        <i className="bi bi-check2-square display-5" />
        <h3 className="mt-3">No tasks found</h3>
        <p className="text-secondary mb-0">Add a task using the form or change your search filters.</p>
      </div>
    );
  }

  return (
    <div className="item-list">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
