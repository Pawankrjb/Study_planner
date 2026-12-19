import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.DEV ? "http://localhost:3000" : "https://study-planner-backend-5e2r.onrender.com",
  withCredentials: true,
});

export default api;
