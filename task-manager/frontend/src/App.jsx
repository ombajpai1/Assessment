import { useCallback, useEffect, useState } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import { createTask, deleteTask, fetchTasks, updateTask } from "./services/taskService.js";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({ search: "", assignee: "", category: "" });
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [notice, setNotice] = useState("");

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchTasks(filters);
      setTasks(data);
      setPageError("");
    } catch (error) {
      setPageError(error.response?.data?.message || "Could not load tasks. Check that the backend and MongoDB are running.");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  async function handleSave(taskData) {
    try {
      if (editingTask) {
        await updateTask(editingTask._id, taskData);
        setNotice("Task updated successfully.");
        setEditingTask(null);
      } else {
        await createTask(taskData);
        setNotice("Task added successfully.");
      }
      await loadTasks();
    } catch (error) {
      const message = error.response?.data?.message || "Unable to save task. Please try again.";
      setPageError(message);
      throw error;
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(id);
      if (editingTask?._id === id) setEditingTask(null);
      setNotice("Task deleted successfully.");
      await loadTasks();
    } catch (error) {
      setPageError(error.response?.data?.message || "Unable to delete task.");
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
          <a className="brand" href="#"><span className="brand-icon"><i className="bi bi-check2-square" /></span> Task<span>Flow</span></a>
          <span className="topbar-label"><i className="bi bi-grid-1x2 me-2" />Sprint Dashboard</span>
        </div>
      </header>

      <main className="container py-4 py-lg-5">
        <section className="hero-section mb-4">
          <div>
            <span className="eyebrow text-white-50">WORKFLOW TRACKING</span>
            <h1>Task Manager</h1>
            <p className="mb-0">Organize team tasks, priorities, and estimated hours in one dashboard.</p>
          </div>
          <div className="hero-icon"><i className="bi bi-check2-square" /></div>
        </section>

        {pageError && <div className="alert alert-danger" role="alert">{pageError}</div>}
        {notice && <div className="alert alert-success alert-dismissible" role="status">{notice}<button type="button" className="btn-close" aria-label="Close" onClick={() => setNotice("")} /></div>}

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-4">
            <TaskForm onSubmit={handleSave} editingTask={editingTask} onCancel={() => setEditingTask(null)} />
          </div>

          <div className="col-lg-8">
            <section className="panel-card">
              <div className="panel-heading list-heading">
                <div>
                  <span className="eyebrow">ACTIVE WORK</span>
                  <h2>Tasks List <span className="count-badge">{tasks.length}</span></h2>
                </div>
                <button className="btn btn-outline-primary btn-sm" onClick={loadTasks}><i className="bi bi-arrow-clockwise me-1" />Refresh</button>
              </div>

              <div className="filter-area">
                <div className="row g-2">
                  <div className="col-md-4">
                    <div className="input-icon">
                      <i className="bi bi-search" />
                      <input className="form-control" name="search" placeholder="Search task title" value={filters.search} onChange={updateFilter} />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <input className="form-control" name="assignee" placeholder="Filter by assignee" value={filters.assignee} onChange={updateFilter} />
                  </div>
                  <div className="col-md-4">
                    <input className="form-control" name="category" placeholder="Filter by category" value={filters.category} onChange={updateFilter} />
                  </div>
                </div>
              </div>

              <TaskList tasks={tasks} loading={loading} onEdit={setEditingTask} onDelete={handleDelete} />
            </section>
          </div>
        </div>
      </main>

      <footer className="footer text-center py-4">
        <span>Task Manager System · MERN Stack Practice Project</span>
      </footer>
    </div>
  );
}
