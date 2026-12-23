function StudentCard({ student, onEdit, onDelete }) {
  return (
    <article className="item-card">
      <div className="item-mark"><i className="bi bi-person-badge-fill" /></div>
      <div className="item-main">
        <div className="d-flex justify-content-between align-items-start gap-2 flex-wrap">
          <div>
            <h3>{student.name}</h3>
            <div className="meta-line">
              <span>{student.course}</span>
              <i className="bi bi-dot" />
              <span>{student.department}</span>
            </div>
          </div>
          <span className="badge-pill"><i className="bi bi-award-fill me-1" />CGPA {Number(student.cgpa).toFixed(1)}</span>
        </div>
        <div className="item-bottom">
          <strong className="item-metric">₹{Number(student.fees).toLocaleString("en-IN")}</strong>
          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-light action-button" onClick={() => onEdit(student)} aria-label={`Edit ${student.name}`}><i className="bi bi-pencil-square me-1" />Edit</button>
            <button className="btn btn-sm btn-outline-danger action-button" onClick={() => onDelete(student._id)} aria-label={`Delete ${student.name}`}><i className="bi bi-trash me-1" />Delete</button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function StudentList({ students, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="empty-state"><div className="spinner-border text-primary" role="status" /><p className="mt-3 mb-0">Loading students...</p></div>;
  }

  if (!students.length) {
    return (
      <div className="empty-state">
        <i className="bi bi-mortarboard display-5" />
        <h3 className="mt-3">No students found</h3>
        <p className="text-secondary mb-0">Add a student using the form or change your search filters.</p>
      </div>
    );
  }

  return (
    <div className="item-list">
      {students.map((student) => (
        <StudentCard key={student._id} student={student} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
