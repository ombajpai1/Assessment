import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

export async function fetchExpenses(filters = {}) {
  const response = await api.get("/expenses", { params: filters });
  return response.data.data;
}

export async function createExpense(expense) {
  const response = await api.post("/expenses", expense);
  return response.data;
}

export async function updateExpense(id, expense) {
  // BUG 5: Calls POST instead of PUT
  const response = await api.post(`/expenses/${id}`, expense);
  return response.data;
}

export async function deleteExpense(id) {
  const response = await api.delete(`/expenses/${id}`);
  return response.data;
}
