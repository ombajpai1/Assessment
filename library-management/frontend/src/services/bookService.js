import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

export async function fetchBooks(filters = {}) {
  const response = await api.get("/books", { params: filters });
  return response.data.data;
}

export async function createBook(book) {
  const response = await api.post("/books", book);
  return response.data;
}

export async function updateBook(id, book) {
  const response = await api.put(`/books/${id}`, book);
  return response.data;
}

export async function deleteBook(id) {
  // BUG 5: Singular "/book/" instead of "/books/"
  const response = await api.delete(`/book/${id}`);
  return response.data;
}
