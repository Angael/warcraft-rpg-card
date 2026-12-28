/** The current sheet's standalone turn order. Discard it on import, account or campaign change.
 * Keep this separate from character persistence, which writes every store update. */
import type { CampaignState } from "@wrpg/campaign";
import { create } from "zustand";
export const useSoloTurns = create<CampaignState | null>(() => null);
export const clearSoloTurns = () => useSoloTurns.setState(null, true);
