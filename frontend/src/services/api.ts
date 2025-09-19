
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/auth",
  withCredentials: true,
});


API.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


API.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalRequest = err.config;

    if (err.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
      
        const refreshRes = await API.post("/refresh", {}, { withCredentials: true });

        localStorage.setItem("accessToken", refreshRes.data.accessToken);

  
        originalRequest.headers["Authorization"] = `Bearer ${refreshRes.data.accessToken}`;
        return API(originalRequest);
      } catch (refreshError) {
      
        localStorage.clear();
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(err);
  }
);

export default API;
