/**
 * Why: who the person at the keyboard is right now: a GM of a campaign, or a character. The last one opened wins. The top
 * bar shows it and leads back to it from anywhere (the handbook), and handbook formulas stay formulas for a GM, who has
 * no character to work them out for. Remembered in this browser, so a rule opened in a new tab knows it too.
 * Use in: AppTopBar (which alone sets it), AppMenu, FormulaText. Keep out: the player's campaign (ownCampaign).
 */
import type { CampaignSummary } from "@wrpg/campaign";
import { create } from "zustand";
import { useCampaignList } from "./campaignStore";

const KEY = "wrpg:gm-place";
const read = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

export const useGmPlaceStore = create<{ campaignId: string | null }>(() => ({
  campaignId: read(),
}));

export const setGmPlace = (campaignId: string | null) => {
  if (useGmPlaceStore.getState().campaignId === campaignId) return;
  useGmPlaceStore.setState({ campaignId });
  try {
    if (campaignId) localStorage.setItem(KEY, campaignId);
    else localStorage.removeItem(KEY);
  } catch {
    // Not remembered: it works until the page is closed.
  }
};

/** The campaign the user is running now, or null when they are a character (or nobody). */
export const useGmCampaign = (): CampaignSummary | null => {
  const id = useGmPlaceStore((state) => state.campaignId);
  const { list } = useCampaignList();
  return list?.find((one) => one.id === id && one.role === "gm") ?? null;
};
