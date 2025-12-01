import axios from "axios";

// Create Axios instance
const axiosClient = axios.create({
  baseURL: "http://127.0.0.1:8000/api", // backend API
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Automatically attach Bearer token if it exists
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("ACCESS_TOKEN");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle responses and 401 errors
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("ACCESS_TOKEN"); // remove invalid token
      console.warn("Unauthorized. Token removed.");
    }
    return Promise.reject(error);
  }
);

export default axiosClient;