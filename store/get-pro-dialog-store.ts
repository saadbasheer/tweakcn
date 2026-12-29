// Stub get-pro dialog store for local development  
import { create } from "zustand";

interface GetProDialogStore {
  isOpen: boolean;
  openGetProDialog: () => void;
  closeGetProDialog: () => void;
}

export const useGetProDialogStore = create<GetProDialogStore>((set) => ({
  isOpen: false,
  openGetProDialog: () => {}, // No-op in local development
  closeGetProDialog: () => set({ isOpen: false }),
})); 