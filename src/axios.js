import axios from "axios";

// Set API base URL based on environment
const isLocal = window.location.hostname === "localhost";

const API_BASE_URL = isLocal
  ? "http://localhost:5001" // local backend
  : "https://mern-backend-production-a933.up.railway.app"; // prod backend

const API = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // ✅ send cookies
  headers: {
    "Content-Type": "application/json",
  },
});

// 🧩 Auth API endpoints
export const authAPI = {
  register: (data) => API.post("/api/auth/register", data),
  login: (data) => API.post("/api/auth/login", data),
  logout: () => API.post("/api/auth/logout"),
};

// 🧩 Demo/Enquiry API
export const demoAPI = {
  bookDemo: (data) => API.post("/api/enquiry/enquiry", data),
};

export default API;
