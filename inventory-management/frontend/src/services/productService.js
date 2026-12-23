import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

export async function fetchProducts(filters = {}) {
  const response = await api.get("/products", { params: filters });
  return response.data.data;
}

export async function createProduct(product) {
  const response = await api.post("/products", product);
  return response.data;
}

export async function updateProduct(id, product) {
  // BUG 5: Singular "/product/" instead of "/products/"
  const response = await api.put(`/product/${id}`, product);
  return response.data;
}

export async function deleteProduct(id) {
  const response = await api.delete(`/products/${id}`);
  return response.data;
}
