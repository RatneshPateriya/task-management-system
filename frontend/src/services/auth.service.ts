import api, { setAccessToken } from "./api";

export const registerUser = async (email: string, password: string) => {
  return api.post("/auth/register", { email, password });
};

export const loginUser = async (email: string, password: string) => {
  const res = await api.post("/auth/login", { email, password });

  setAccessToken(res.data.accessToken);
  localStorage.setItem("refreshToken", res.data.refreshToken);

  return res.data;
};

export const logoutUser = async () => {
  const refreshToken = localStorage.getItem("refreshToken");
  await api.post("/auth/logout", { refreshToken });
  localStorage.removeItem("refreshToken");
};