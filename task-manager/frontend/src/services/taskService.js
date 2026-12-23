import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

export async function fetchTasks(filters = {}) {
  const response = await api.get("/tasks", { params: filters });
  return response.data.data;
}

export async function createTask(task) {
  const response = await api.post("/tasks", task);
  return response.data;
}

export async function updateTask(id, task) {
  // BUG 5: Calls PATCH while backend route only supports PUT
  const response = await api.patch(`/tasks/${id}`, task);
  return response.data;
}

export async function deleteTask(id) {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
}
