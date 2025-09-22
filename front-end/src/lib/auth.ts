import { create } from "zustand";
import { api, apiLogin, apiRegister } from "./api";

export type User = { id: string; email: string } | null;

type AuthState = {
  user: User;
  isAuthenticating: boolean;
  hydrate: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

export const useAuth = create<AuthState>((set) => ({
  user: (() => {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("user_email");
    return token && email ? { id: "1", email } : null;
  })(),
  isAuthenticating: false,

  async hydrate() {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("user_email");
    if (!token || !email) return;
    try {
      // Lightweight validation: any protected endpoint works
      await api.get("/api/cart");
      // if 200, keep user as-is
      if (!useAuth.getState().user) set({ user: { id: "1", email } });
    } catch {
      // On 401 or error, clear credentials
      localStorage.removeItem("token");
      localStorage.removeItem("user_email");
      set({ user: null });
    }
  },

  async login(email: string, password: string) {
    set({ isAuthenticating: true });
    const { token } = await apiLogin(email, password);

    localStorage.setItem("token", token);
    localStorage.setItem("user_email", email);
    set({ user: { id: "1", email }, isAuthenticating: false });
  },

  async register(name: string, email: string, password: string) {
    set({ isAuthenticating: true });
    const { token } = await apiRegister(name, email, password);
    localStorage.setItem("token", token);
    localStorage.setItem("user_email", email);
    set({ user: { id: "1", email }, isAuthenticating: false });
  },

  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user_email");
    set({ user: null });
  },
}));
