import api from "./api";

export async function getAnalysisHistory() {
  const response = await api.get("/api/analysis/history"); // added /api
  return response.data;
}