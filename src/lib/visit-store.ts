import { create } from "zustand";

type VisitState = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

export const useVisit = create<VisitState>((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
}));
