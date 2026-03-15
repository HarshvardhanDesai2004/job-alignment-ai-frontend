import api from "./api";

interface GenerateCoverLetterPayload {
  resumeId: string;
  jdId: string;
}

interface CoverLetterResponse {
  success: boolean;
  coverLetter: string;
}

export async function generateCoverLetter(
  payload: GenerateCoverLetterPayload
): Promise<CoverLetterResponse> {

  const response = await api.post("/api/cover-letter/generate", payload);

  return response.data;
}