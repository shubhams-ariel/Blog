import axios from "axios";

const todoAPI = axios.create({
  baseURL: "http://localhost:5000/todos",
  withCredentials: true, 
});

todoAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

todoAPI.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalRequest = err.config;

    if (err.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshRes = await axios.post(
          "http://localhost:5000/auth/refresh",
          {},
          { withCredentials: true }
        );
        const newAccessToken = refreshRes.data.accessToken;
        localStorage.setItem("accessToken", newAccessToken);
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return todoAPI(originalRequest);
      } catch (refreshErr) {
        alert("Session expired. Please log in again.");
        localStorage.clear();
        window.location.href = "/login";
        return Promise.reject(refreshErr);
      }
    }

    return Promise.reject(err); 
  }
);

export default todoAPI;