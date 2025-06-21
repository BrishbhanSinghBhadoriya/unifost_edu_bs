import axios from "axios";

const API = axios.create({
  baseURL: "https://mern-backend-production-a933.up.railway.app",
  withCredentials: true,
});

export const authAPI = { /* ... */ };
export const demoAPI = {
  bookDemo: (data) => API.post("/demo-requests", data),
};
export default API;
