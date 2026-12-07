import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
});

export async function explainIssue(url) {
  try {
    const { data } = await api.post("/api/explain", { url });
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.error || "Could not reach the server.");
  }
}

export async function findIssues(language, page = 1) {
  try {
    const { data } = await api.get("/api/issues", { params: { language, page } });
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.error || "Could not reach the server.");
  }
}