import { create } from "zustand";

export type SaveStatus = "idle" | "saving" | "saved";

interface UiState {
  // Why: save indicator is ephemeral UI feedback; persisting it in character
  // payload creates noise without gameplay value.
  saveStatus: SaveStatus;
  setSaveStatus: (status: SaveStatus) => void;
  // Why: on tablets/phones the sheet sidebar (resources, notes) is a bottom sheet owned by SheetView and
  // opened from the top bar's resource strip (AppTopBar), so the open flag is shared UI state.
  sidebarSheetOpen: boolean;
  setSidebarSheetOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  saveStatus: "idle",
  setSaveStatus: (status) => set({ saveStatus: status }),
  sidebarSheetOpen: false,
  setSidebarSheetOpen: (open) => set({ sidebarSheetOpen: open }),
}));

export const setUiSaveStatus = (status: SaveStatus) => {
  useUiStore.getState().setSaveStatus(status);
};
