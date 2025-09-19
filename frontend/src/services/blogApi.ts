import axios from "axios";
import type { IBlog } from "../interfaces/Blog";

const blogAPIInstance = axios.create({
  baseURL: "http://localhost:5000/blogs",
  withCredentials: true,
});

blogAPIInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default {
  getAll: () => blogAPIInstance.get<IBlog[]>("/"),
  getById: (id: string) => blogAPIInstance.get<IBlog>(`/${id}`),
  create: (data: { title: string; content: string;  }) =>
    blogAPIInstance.post<IBlog>("/", data),
   
   update: (id: string, data: { title?: string; content?: string; tags?: string[] }) => blogAPIInstance.put<IBlog>(`/${id}`, data),
  delete: (id: string) => blogAPIInstance.delete<IBlog>(`/${id}`),
};
