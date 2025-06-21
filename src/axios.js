import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "https://mern-backend-production-a933.up.railway.app";

const API = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export const authAPI = {
  register: (data) => API.post("/api/auth/register", data),
  login: (data) => API.post("/api/auth/login", data),
  logout: () => API.post("/api/auth/logout")
};

export const demoAPI = {
  bookDemo: (data) => API.post("/api/enquiry/enquiry", data),
};
export default API;
