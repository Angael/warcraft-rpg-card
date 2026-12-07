import { create } from "zustand";

interface UiState {
  // Why: on tablets/phones the sheet sidebar (resources, notes) is a bottom sheet owned by SheetView and
  // opened from the top bar's resource strip (AppTopBar), so the open flag is shared UI state.
  sidebarSheetOpen: boolean;
  setSidebarSheetOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  sidebarSheetOpen: false,
  setSidebarSheetOpen: (open) => set({ sidebarSheetOpen: open }),
}));
