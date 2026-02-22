import { create } from "zustand";

export type SaveStatus = "idle" | "saving" | "saved";
export type CombatViewMode = "stats" | "fight";

interface UiState {
  // Why: save indicator is ephemeral UI feedback; persisting it in character
  // payload creates noise without gameplay value.
  saveStatus: SaveStatus;
  // Why: preferred combat tab sub-view should survive tab remounts but should
  // not pollute exported/imported character data.
  combatViewMode: CombatViewMode;
  setSaveStatus: (status: SaveStatus) => void;
  setCombatViewMode: (mode: CombatViewMode) => void;
}

export const useUiStore = create<UiState>((set) => ({
  saveStatus: "idle",
  combatViewMode: "stats",
  setSaveStatus: (status) => set({ saveStatus: status }),
  setCombatViewMode: (mode) => set({ combatViewMode: mode }),
}));

export const setUiSaveStatus = (status: SaveStatus) => {
  useUiStore.getState().setSaveStatus(status);
};
