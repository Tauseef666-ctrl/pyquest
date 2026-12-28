// Transient UI feedback (XP toasts, celebrations) kept out of persisted state.
import { create } from "zustand";
import type { XPNotice } from "../data/types";

interface UiState {
  notices: XPNotice[];
  push: (notice: Omit<XPNotice, "id">) => void;
  dismiss: (id: number) => void;
  clear: () => void;
}

export const useUiStore = create<UiState>()((set) => ({
  notices: [],
  push: (notice) =>
    set((s) => ({
      notices: [
        ...s.notices,
        { ...notice, id: Date.now() + s.notices.length + Math.random() },
      ].slice(-4),
    })),
  dismiss: (id) =>
    set((s) => ({ notices: s.notices.filter((n) => n.id !== id) })),
  clear: () => set({ notices: [] }),
}));
