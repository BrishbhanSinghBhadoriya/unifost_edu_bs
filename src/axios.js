import axios from "axios";

const API = axios.create({
  baseURL: "https://mern-backend-production-a933.up.railway.app",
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
