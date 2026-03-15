import api from "./api";

interface AnalyzeParams {
  resumeId: string;
  jdId: string;
}

export async function analyzeResume(params: AnalyzeParams) {
  const response = await api.post("/api/analysis/analyze", params); // added /api
  return response.data;
}

export async function getAnalysisById(id: string) {
  const response = await api.get(`/api/analysis/${id}`); // added /api
  return response.data;
}