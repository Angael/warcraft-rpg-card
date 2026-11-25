/**
 * Why: open/close state of the global quick-find dialog, so any chrome (sheet header, hub, wiki bar) can open
 * it with an optional prefilled query, and a Ctrl/Cmd+K handler lives in one place.
 * Use in: QuickFind shell and its triggers.
 * Keep out: search logic and handbook data (this module is part of the initial bundle).
 */
import { create } from "zustand";

interface QuickFindState {
  opened: boolean;
  initialQuery: string;
  open: (query?: string) => void;
  close: () => void;
}

export const useQuickFindStore = create<QuickFindState>((set) => ({
  opened: false,
  initialQuery: "",
  open: (query = "") => set({ opened: true, initialQuery: query }),
  close: () => set({ opened: false }),
}));

/** Starts downloading the dialog code and the handbook data before the user needs them. */
export function prefetchQuickFind(): void {
  void import("../components/QuickFindDialog");
  void import("./loadHandbook").then((m) => m.loadHandbook());
}
