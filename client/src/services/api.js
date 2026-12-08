import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const call = async (fn) => {
  try {
    const { data } = await fn();
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.error || "Could not reach the server.");
  }
};

export const explainIssue = (url) => call(() => api.post("/api/explain", { url }));
export const findIssues = (language, page = 1) =>
  call(() => api.get("/api/issues", { params: { language, page } }));

export const registerUser = (body) => call(() => api.post("/api/auth/register", body));
export const loginUser = (body) => call(() => api.post("/api/auth/login", body));
export const getMe = () => call(() => api.get("/api/auth/me"));

export const getTracked = () => call(() => api.get("/api/track"));
export const trackIssue = (body) => call(() => api.post("/api/track", body));
export const updateTracked = (id, status) =>
  call(() => api.patch(`/api/track/${id}`, { status }));
export const lookupTracked = (url) =>
  call(() => api.get("/api/track/lookup", { params: { url } }));
export const saveChecklist = (id, checklist) =>
  call(() => api.patch(`/api/track/${id}/checklist`, { checklist }));
export const deleteTracked = (id) => call(() => api.delete(`/api/track/${id}`));