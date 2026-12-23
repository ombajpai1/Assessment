import { useCallback, useEffect, useState } from "react";
import ProductForm from "./components/ProductForm.jsx";
import ProductList from "./components/ProductList.jsx";
import { createProduct, deleteProduct, fetchProducts, updateProduct } from "./services/productService.js";

export default function App() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [filters, setFilters] = useState({ search: "", sku: "", category: "" });
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [notice, setNotice] = useState("");

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchProducts(filters);
      setProducts(data);
      setPageError("");
    } catch (error) {
      setPageError(error.response?.data?.message || "Could not load products. Check that the backend and MongoDB are running.");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  async function handleSave(productData) {
    try {
      if (editingProduct) {
        await updateProduct(editingProduct._id, productData);
        setNotice("Product updated successfully.");
        setEditingProduct(null);
      } else {
        await createProduct(productData);
        setNotice("Product added successfully.");
      }
      await loadProducts();
    } catch (error) {
      const message = error.response?.data?.message || "Unable to save product. Please try again.";
      setPageError(message);
      throw error;
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteProduct(id);
      if (editingProduct?._id === id) setEditingProduct(null);
      setNotice("Product deleted successfully.");
      await loadProducts();
    } catch (error) {
      setPageError(error.response?.data?.message || "Unable to delete product.");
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
          <a className="brand" href="#"><span className="brand-icon"><i className="bi bi-box-seam-fill" /></span> Stock<span>Manager</span></a>
          <span className="topbar-label"><i className="bi bi-grid-1x2 me-2" />Inventory Dashboard</span>
        </div>
      </header>

      <main className="container py-4 py-lg-5">
        <section className="hero-section mb-4">
          <div>
            <span className="eyebrow text-white-50">WAREHOUSE STOCK</span>
            <h1>Inventory Management</h1>
            <p className="mb-0">Manage products, SKUs, categories, and stock quantities from one dashboard.</p>
          </div>
          <div className="hero-icon"><i className="bi bi-box-seam" /></div>
        </section>

        {pageError && <div className="alert alert-danger" role="alert">{pageError}</div>}
        {notice && <div className="alert alert-success alert-dismissible" role="status">{notice}<button type="button" className="btn-close" aria-label="Close" onClick={() => setNotice("")} /></div>}

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-4">
            <ProductForm onSubmit={handleSave} editingProduct={editingProduct} onCancel={() => setEditingProduct(null)} />
          </div>

          <div className="col-lg-8">
            <section className="panel-card">
              <div className="panel-heading list-heading">
                <div>
                  <span className="eyebrow">IN STOCK</span>
                  <h2>Products List <span className="count-badge">{products.length}</span></h2>
                </div>
                <button className="btn btn-outline-primary btn-sm" onClick={loadProducts}><i className="bi bi-arrow-clockwise me-1" />Refresh</button>
              </div>

              <div className="filter-area">
                <div className="row g-2">
                  <div className="col-md-4">
                    <div className="input-icon">
                      <i className="bi bi-search" />
                      <input className="form-control" name="search" placeholder="Search product name" value={filters.search} onChange={updateFilter} />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <input className="form-control" name="sku" placeholder="Filter by SKU" value={filters.sku} onChange={updateFilter} />
                  </div>
                  <div className="col-md-4">
                    <input className="form-control" name="category" placeholder="Filter by category" value={filters.category} onChange={updateFilter} />
                  </div>
                </div>
              </div>

              <ProductList products={products} loading={loading} onEdit={setEditingProduct} onDelete={handleDelete} />
            </section>
          </div>
        </div>
      </main>

      <footer className="footer text-center py-4">
        <span>Inventory Management System · MERN Stack Practice Project</span>
      </footer>
    </div>
  );
}
