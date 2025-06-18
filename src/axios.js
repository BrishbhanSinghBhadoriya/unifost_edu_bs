import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/api",
  withCredentials: true,
});

export const authAPI = { /* ... */ };
export const demoAPI = {
  bookDemo: (data) => API.post("/demo-requests", data),
};
export default API;
