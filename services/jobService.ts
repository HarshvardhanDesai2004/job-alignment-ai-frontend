import api from "./api";

export async function createJobDescription(data: { text: string }) {
  const response = await api.post("/api/jobs", data); // added /api
  return response.data;
}

export async function getJobDescriptions() {
  const response = await api.get("/api/jobs"); // added /api
  return response.data;
}

export async function getJobDescriptionById(id: string) {
  const response = await api.get(`/api/jobs/${id}`); // added /api
  return response.data;
}

export async function deleteJobDescription(id: string) {
  const response = await api.delete(`/api/jobs/${id}`); // added /api
  return response.data;
}