/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { AxiosError } from "axios";

const baseURL = ""; // use vite proxy for /api in dev

export const api = axios.create({
  baseURL,
  withCredentials: false,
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
  stock?: number;
};

export type CartItem = {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
};

// helpers to normalize API envelopes
function unwrap<T>(raw: any): T {
  // common shapes: { data: {...} } or { data: { items: [...] } }
  if (raw && typeof raw === "object") {
    const d = (raw as any).data ?? raw;
    if (d && typeof d === "object" && "items" in d)
      return (d as any).items as T;
    return d as T;
  }
  return raw as T;
}

// ---- Endpoints wrappers ----
export async function apiRegister(
  name: string,
  email: string,
  password: string
): Promise<{ token: string }> {
  const { data } = await api.post("/api/auth/register", {
    name,
    email,
    password,
  });
  return unwrap<{ token: string }>(data);
}

export async function apiLogin(
  email: string,
  password: string
): Promise<{ token: string }> {
  const { data } = await api.post("/api/auth/login", { email, password });
  return unwrap<{ token: string }>(data);
}

export async function apiGetProducts(
  page = 1,
  pageSize = 20
): Promise<PaginatedResponse<Product>> {
  const { data } = await api.get("/api/products", {
    params: { page, pageSize },
  });

  // Don't use unwrap() here because we need the full data object with items and pagination
  const responseData = data.data || data;

  const items = responseData.items || [];
  const pagination = responseData.pagination || {
    page,
    limit: pageSize,
    total: items.length,
  };

  // Ensure stock field is properly mapped
  const normalizedItems = Array.isArray(items)
    ? items.map((item: any) => ({
        ...item,
        id: String(item.id),
        stock: Number(item.stock || 0),
      }))
    : [];

  return {
    items: normalizedItems,
    page: pagination.page,
    pageSize: pagination.limit,
    total: pagination.total,
  } as PaginatedResponse<Product>;
}

export async function apiSearchProducts(q: string): Promise<Product[]> {
  const { data } = await api.get("/api/products/search", { params: { q } });
  const items = unwrap<any[]>(data);

  // Ensure stock field is properly mapped
  return items.map((item: any) => ({
    ...item,
    id: String(item.id),
    stock: Number(item.stock || 0),
  }));
}

export async function apiGetCart(): Promise<CartItem[]> {
  const { data } = await api.get("/api/cart");
  return unwrap<CartItem[]>(data);
}

export async function apiAddCart(
  productId: string,
  quantity = 1
): Promise<CartItem> {
  const { data } = await api.post("/api/cart", { productId, quantity });
  return unwrap<CartItem>(data);
}

export async function apiUpdateCart(
  id: string,
  quantity: number
): Promise<CartItem> {
  const { data } = await api.put(`/api/cart/${id}`, { quantity });
  return unwrap<CartItem>(data);
}

export async function apiDeleteCart(id: string): Promise<void> {
  await api.delete(`/api/cart/${id}`);
}
