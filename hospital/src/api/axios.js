import axios from "axios";

// Create an axios instance with base URL of your backend
const api = axios.create({
  baseURL: "http://localhost:8080", // Spring Boot backend
});

// Attach JWT token automatically to every request (if exists)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
