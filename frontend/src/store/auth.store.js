import { create } from "zustand";
import { login, signup } from "../services/auth.service.js";

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem("token"),
  loading: false,
  error: null,

  loginUser: async (credentials) => {
    set({ loading: true, error: null });
    try {
      const data = await login(credentials);
      localStorage.setItem("token", data.token);
      set({ user: data.user, token: data.token, loading: false });
    } catch (error) {
      set({ error, loading: false });
      throw error;
    }
  },

  signupUser: async (payload) => {
    set({ loading: true, error: null });
    try {
      const data = await signup(payload);
      localStorage.setItem("token", data.token);
      set({ user: data.user, token: data.token, loading: false });
    } catch (error) {
      set({ error, loading: false });
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ user: null, token: null, error: null });
  },
}));
