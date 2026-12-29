// Stub auth store for local development
import { create } from "zustand";

interface AuthStore {
  isOpen: boolean;
  mode: "signin" | "signup";
  postLoginAction: any;
  openAuthDialog: (mode: "signin" | "signup", action?: string) => void;
  closeAuthDialog: () => void;
  clearPostLoginAction: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isOpen: false,
  mode: "signin",
  postLoginAction: null,
  openAuthDialog: () => {}, // No-op in local development
  closeAuthDialog: () => set({ isOpen: false }),
  clearPostLoginAction: () => set({ postLoginAction: null }),
})); 