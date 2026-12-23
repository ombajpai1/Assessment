import { useCallback, useEffect, useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";
import { createStudent, deleteStudent, fetchStudents, updateStudent } from "./services/studentService.js";

export default function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [filters, setFilters] = useState({ search: "", course: "", department: "" });
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [notice, setNotice] = useState("");

  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchStudents(filters);
      setStudents(data);
      setPageError("");
    } catch (error) {
      setPageError(error.response?.data?.message || "Could not load students. Check that the backend and MongoDB are running.");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  async function handleSave(studentData) {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, studentData);
        setNotice("Student updated successfully.");
        setEditingStudent(null);
      } else {
        await createStudent(studentData);
        setNotice("Student added successfully.");
      }
      await loadStudents();
    } catch (error) {
      const message = error.response?.data?.message || "Unable to save student. Please try again.";
      setPageError(message);
      throw error;
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await deleteStudent(id);
      if (editingStudent?._id === id) setEditingStudent(null);
      setNotice("Student deleted successfully.");
      await loadStudents();
    } catch (error) {
      setPageError(error.response?.data?.message || "Unable to delete student.");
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
          <a className="brand" href="#"><span className="brand-icon"><i className="bi bi-mortarboard-fill" /></span> Edu<span>Manager</span></a>
          <span className="topbar-label"><i className="bi bi-grid-1x2 me-2" />Management Dashboard</span>
        </div>
      </header>

      <main className="container py-4 py-lg-5">
        <section className="hero-section mb-4">
          <div>
            <span className="eyebrow text-white-50">ACADEMIC RECORDS</span>
            <h1>Student Management</h1>
            <p className="mb-0">Manage student profiles, courses, and performance from one dashboard.</p>
          </div>
          <div className="hero-icon"><i className="bi bi-mortarboard" /></div>
        </section>

        {pageError && <div className="alert alert-danger" role="alert">{pageError}</div>}
        {notice && <div className="alert alert-success alert-dismissible" role="status">{notice}<button type="button" className="btn-close" aria-label="Close" onClick={() => setNotice("")} /></div>}

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-4">
            <StudentForm onSubmit={handleSave} editingStudent={editingStudent} onCancel={() => setEditingStudent(null)} />
          </div>

          <div className="col-lg-8">
            <section className="panel-card">
              <div className="panel-heading list-heading">
                <div>
                  <span className="eyebrow">ENROLLED STUDENTS</span>
                  <h2>Students List <span className="count-badge">{students.length}</span></h2>
                </div>
                <button className="btn btn-outline-primary btn-sm" onClick={loadStudents}><i className="bi bi-arrow-clockwise me-1" />Refresh</button>
              </div>

              <div className="filter-area">
                <div className="row g-2">
                  <div className="col-md-4">
                    <div className="input-icon">
                      <i className="bi bi-search" />
                      <input className="form-control" name="search" placeholder="Search student name" value={filters.search} onChange={updateFilter} />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <input className="form-control" name="course" placeholder="Filter by course" value={filters.course} onChange={updateFilter} />
                  </div>
                  <div className="col-md-4">
                    <input className="form-control" name="department" placeholder="Filter by department" value={filters.department} onChange={updateFilter} />
                  </div>
                </div>
              </div>

              <StudentList students={students} loading={loading} onEdit={setEditingStudent} onDelete={handleDelete} />
            </section>
          </div>
        </div>
      </main>

      <footer className="footer text-center py-4">
        <span>Student Management System · MERN Stack Practice Project</span>
      </footer>
    </div>
  );
}
