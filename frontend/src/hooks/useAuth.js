import { useAuthStore } from "../store/auth.store.js";

export const useAuth = () => {
  return useAuthStore();
};
