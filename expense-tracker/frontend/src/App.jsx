import { useCallback, useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import { createExpense, deleteExpense, fetchExpenses, updateExpense } from "./services/expenseService.js";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);
  const [filters, setFilters] = useState({ search: "", category: "", paymentMode: "" });
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [notice, setNotice] = useState("");

  const loadExpenses = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchExpenses(filters);
      setExpenses(data);
      setPageError("");
    } catch (error) {
      setPageError(error.response?.data?.message || "Could not load expenses. Check that the backend and MongoDB are running.");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  async function handleSave(expenseData) {
    try {
      if (editingExpense) {
        await updateExpense(editingExpense._id, expenseData);
        setNotice("Expense updated successfully.");
        setEditingExpense(null);
      } else {
        await createExpense(expenseData);
        setNotice("Expense added successfully.");
      }
      await loadExpenses();
    } catch (error) {
      const message = error.response?.data?.message || "Unable to save expense. Please try again.";
      setPageError(message);
      throw error;
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this expense?")) return;
    try {
      await deleteExpense(id);
      if (editingExpense?._id === id) setEditingExpense(null);
      setNotice("Expense deleted successfully.");
      await loadExpenses();
    } catch (error) {
      setPageError(error.response?.data?.message || "Unable to delete expense.");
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
          <a className="brand" href="#"><span className="brand-icon"><i className="bi bi-wallet2" /></span> Spend<span>Manager</span></a>
          <span className="topbar-label"><i className="bi bi-grid-1x2 me-2" />Expense Dashboard</span>
        </div>
      </header>

      <main className="container py-4 py-lg-5">
        <section className="hero-section mb-4">
          <div>
            <span className="eyebrow text-white-50">PERSONAL FINANCE</span>
            <h1>Expense Tracker</h1>
            <p className="mb-0">Record, categorize, and track your expenses from one dashboard.</p>
          </div>
          <div className="hero-icon"><i className="bi bi-wallet2" /></div>
        </section>

        {pageError && <div className="alert alert-danger" role="alert">{pageError}</div>}
        {notice && <div className="alert alert-success alert-dismissible" role="status">{notice}<button type="button" className="btn-close" aria-label="Close" onClick={() => setNotice("")} /></div>}

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-4">
            <ExpenseForm onSubmit={handleSave} editingExpense={editingExpense} onCancel={() => setEditingExpense(null)} />
          </div>

          <div className="col-lg-8">
            <section className="panel-card">
              <div className="panel-heading list-heading">
                <div>
                  <span className="eyebrow">RECORDED TRANSACTIONS</span>
                  <h2>Expenses List <span className="count-badge">{expenses.length}</span></h2>
                </div>
                <button className="btn btn-outline-primary btn-sm" onClick={loadExpenses}><i className="bi bi-arrow-clockwise me-1" />Refresh</button>
              </div>

              <div className="filter-area">
                <div className="row g-2">
                  <div className="col-md-4">
                    <div className="input-icon">
                      <i className="bi bi-search" />
                      <input className="form-control" name="search" placeholder="Search expense title" value={filters.search} onChange={updateFilter} />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <input className="form-control" name="category" placeholder="Filter by category" value={filters.category} onChange={updateFilter} />
                  </div>
                  <div className="col-md-4">
                    <input className="form-control" name="paymentMode" placeholder="Filter by payment mode" value={filters.paymentMode} onChange={updateFilter} />
                  </div>
                </div>
              </div>

              <ExpenseList expenses={expenses} loading={loading} onEdit={setEditingExpense} onDelete={handleDelete} />
            </section>
          </div>
        </div>
      </main>

      <footer className="footer text-center py-4">
        <span>Expense Tracker System · MERN Stack Practice Project</span>
      </footer>
    </div>
  );
}
