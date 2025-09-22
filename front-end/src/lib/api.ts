import axios, { AxiosError } from "axios";

const baseURL = (import.meta as any).env?.VITE_API_BASE_URL || "";

export const api = axios.create({
  baseURL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      // opcional: redirecionar para login via location
    }
    return Promise.reject(error);
  }
);

export type PaginatedResponse<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
};

export type Product = {
  id: string;
  name: string;
  code?: string;
  price: number;
  imageUrl?: string;
};

export type CartItem = {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
};
