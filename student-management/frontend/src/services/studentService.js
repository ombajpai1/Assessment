import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

export async function fetchStudents(filters = {}) {
  const response = await api.get("/students", { params: filters });
  return response.data.data;
}

export async function createStudent(student) {
  const response = await api.post("/students", student);
  return response.data;
}

export async function updateStudent(id, student) {
  // BUG 5: Calls PATCH while backend route only supports PUT
  const response = await api.patch(`/students/${id}`, student);
  return response.data;
}

export async function deleteStudent(id) {
  const response = await api.delete(`/students/${id}`);
  return response.data;
}
