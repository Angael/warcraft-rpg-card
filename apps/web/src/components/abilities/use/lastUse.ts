/**
 * Why: the last thing done with a "use" button, the only one that can be taken back, and only in the same turn.
 * Kept for the page, not saved. Another character or an import clears it (characterStore).
 * Keep out: how it is taken back (useTable.ts).
 */
import type { Undo } from "@/domain/abilities/use/applyUse";
import type { Moment } from "@/domain/abilities/use/useStatus";
import type { Companion } from "@/types/companions";
import type { EnergyHold } from "@wrpg/campaign";
import { create } from "zustand";

export interface LastUse {
  undo: Undo;
  at: Moment;
  /** Companions it called. */
  companionIds: string[];
  /** Companions that made room for them: a totem of the same type. */
  replaced?: Companion[];
  /** What puts the turn's Energia back as it was. */
  hold?: EnergyHold;
}

export const useLastUse = create<{ last: LastUse | null }>(() => ({
  last: null,
}));
export const clearLastUse = () => useLastUse.setState({ last: null });
