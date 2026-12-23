function ProductCard({ product, onEdit, onDelete }) {
  return (
    <article className="item-card">
      <div className="item-mark"><i className="bi bi-box-seam-fill" /></div>
      <div className="item-main">
        <div className="d-flex justify-content-between align-items-start gap-2 flex-wrap">
          <div>
            <h3>{product.name}</h3>
            <div className="meta-line">
              <span>{product.sku}</span>
              <i className="bi bi-dot" />
              <span>{product.category}</span>
            </div>
          </div>
          <span className="badge-pill"><i className="bi bi-boxes me-1" />Qty {product.quantity}</span>
        </div>
        <div className="item-bottom">
          <strong className="item-metric">₹{Number(product.unitPrice).toLocaleString("en-IN")}</strong>
          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-light action-button" onClick={() => onEdit(product)} aria-label={`Edit ${product.name}`}><i className="bi bi-pencil-square me-1" />Edit</button>
            <button className="btn btn-sm btn-outline-danger action-button" onClick={() => onDelete(product._id)} aria-label={`Delete ${product.name}`}><i className="bi bi-trash me-1" />Delete</button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProductList({ products, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="empty-state"><div className="spinner-border text-primary" role="status" /><p className="mt-3 mb-0">Loading products...</p></div>;
  }

  if (!products.length) {
    return (
      <div className="empty-state">
        <i className="bi bi-box-seam display-5" />
        <h3 className="mt-3">No products found</h3>
        <p className="text-secondary mb-0">Add a product using the form or change your search filters.</p>
      </div>
    );
  }

  return (
    <div className="item-list">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
