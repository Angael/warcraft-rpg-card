import { create } from "zustand";

export type SaveStatus = "idle" | "saving" | "saved";

interface UiState {
  // Why: save indicator is ephemeral UI feedback; persisting it in character
  // payload creates noise without gameplay value.
  saveStatus: SaveStatus;
  setSaveStatus: (status: SaveStatus) => void;
  // Why: the app drawer (tablets/phones) lives in AppTopBar; SheetView portals its sidebar into `drawerSlot`.
  sheetDrawerOpen: boolean;
  setSheetDrawerOpen: (open: boolean) => void;
  drawerSlot: HTMLElement | null;
  setDrawerSlot: (el: HTMLElement | null) => void;
}

export const useUiStore = create<UiState>((set) => ({
  saveStatus: "idle",
  setSaveStatus: (status) => set({ saveStatus: status }),
  sheetDrawerOpen: false,
  setSheetDrawerOpen: (open) => set({ sheetDrawerOpen: open }),
  drawerSlot: null,
  setDrawerSlot: (el) => set({ drawerSlot: el }),
}));

export const setUiSaveStatus = (status: SaveStatus) => {
  useUiStore.getState().setSaveStatus(status);
};
