import api from "./api";

export async function uploadResume(file: File) {
  const formData = new FormData();
  formData.append("resume", file);

  const response = await api.post("/api/resumes/upload", formData, { // added /api
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
}

export async function getResumes() {
  const response = await api.get("/api/resumes"); // added /api
  return response.data;
}

export async function getResumeById(id: string) {
  const response = await api.get(`/api/resumes/${id}`); // added /api
  return response.data;
}

export async function deleteResume(id: string) {
  const response = await api.delete(`/api/resumes/${id}`); // added /api
  return response.data;
}