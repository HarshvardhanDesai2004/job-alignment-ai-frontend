import api from "./api";

/* LOGIN */
export async function loginUser(email: string, password: string) {
  const response = await api.post("/api/auth/login", { email, password });
  return response.data; // { token, user }
}

/* REGISTER */
export async function registerUser(data: any) {
  const response = await api.post("/api/auth/register", data);
  return response.data;
}

/* FORGOT PASSWORD */
export async function forgotPassword(email: string) {
  const response = await api.post("/api/auth/forgot-password", { email });
  return response.data;
}

/* RESET PASSWORD */
export async function resetPassword(token: string, password: string) {
  const response = await api.post(`/api/auth/reset-password/${token}`, {
    password,
  });
  return response.data;
}