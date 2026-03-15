import api from "./api";

interface AISuggestionParams {
  resumeId: string;
  jdId: string;
}

export async function generateAISuggestions(params: AISuggestionParams) {
  // Updated route to include /api prefix
  const response = await api.post("/api/ai/generate", params);
  return response.data;
}