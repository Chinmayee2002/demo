import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      // const token = localStorage.getItem("access_token");
      const token =
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiQmlub2Qga3VtYXIgRGFzaCIsInR5cGUiOjEsImVtYWlsIjoiZGFzaGIxMDM3QGdtYWlsLmNvbSIsIm1vYmlsZSI6IjkxOTMzNzgxNTEwNyIsInJvbGVJZCI6MSwidXNlcklkIjo3Miwicm9sZU5hbWUiOiJBZG1pbiIsInRlbmFudElkIjoxLCJjb250YWN0SWQiOm51bGwsImxvY2F0aW9uSWQiOjM0LCJ0ZW5hbnROYW1lIjoiS2FscGFuaVggVGVjaG5vbG9naWVzIiwidGVuYW50VHlwZSI6ImNvbXBhbnkiLCJsb2NhdGlvbklkcyI6WzMzLDM0XSwibG9jYXRpb25OYW1lIjoiQmh1YmFuZXN3YXIiLCJsb2NhdGlvbk5hbWVzIjpbIktvbGthdGEiLCJCaHViYW5lc3dhciJdLCJyZWZyZXNoIjp0cnVlLCJpYXQiOjE3NjYyMTAwMTMsImV4cCI6MTc2NjgxNDgxM30.FjaFwvGa5eBN8wHOt7HibdNX7HrGFxy05ewflJOffvY";
      localStorage.setItem("access_token", token);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("access_token");
      window.location.href = "/login";
    }

    return Promise.reject(
      error.response?.data || { message: "Something went wrong" }
    );
  }
);

export default api;
