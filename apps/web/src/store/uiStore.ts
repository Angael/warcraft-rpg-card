import { create } from "zustand";

export type SaveStatus = "idle" | "saving" | "saved";

interface UiState {
  // Why: save indicator is ephemeral UI feedback; persisting it in character
  // payload creates noise without gameplay value.
  saveStatus: SaveStatus;
  setSaveStatus: (status: SaveStatus) => void;
}

export const useUiStore = create<UiState>((set) => ({
  saveStatus: "idle",
  setSaveStatus: (status) => set({ saveStatus: status }),
}));

export const setUiSaveStatus = (status: SaveStatus) => {
  useUiStore.getState().setSaveStatus(status);
};
