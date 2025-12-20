import axios from "axios";
import { getToken } from "../utils/token";

const api = axios.create({
  baseURL: "https://ablespace-dzt8.onrender.com/api"
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
