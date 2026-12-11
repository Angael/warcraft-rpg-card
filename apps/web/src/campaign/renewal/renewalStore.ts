/**
 * Why: the one renewal on show right now, outside React so sync code (OwnCampaignSync, the time picker) can
 * announce one. A renewal that comes while another is still on show merges into it (`mergeRenewals`) and
 * keeps it up a little longer, so a burst of updates is one moment, not a stack of them.
 * Use in: `announceRenewal` from whatever changed the resources; `useRenewal` in RenewalOverlay and the marks
 * on the resource bars. Keep out: deciding what a renewal is (renewal.ts) and drawing it.
 */
import { useSyncExternalStore } from "react";
import { type Renewal, mergeRenewals } from "./renewal";
import { FILL_EASE, FILL_MS } from "./renewalScene";

/** How long a renewal stays on show after its last part came; longer when nothing moves, to be read. */
export const RENEWAL_SHOW_MS = 2_600;
const STILL_SHOW_MS = 4_000;
const lessMotion = () =>
  globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

export interface ShownRenewal {
  renewal: Renewal;
  /** One per moment: a merged part keeps it. */
  id: number;
  /** Grows with every merged part. */
  version: number;
  /** Nothing moves: a still, clear state (the player asked for less motion). */
  still: boolean;
}

let shown: ShownRenewal | null = null;
let nextId = 1;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

const set = (next: ShownRenewal | null) => {
  shown = next;
  for (const listener of listeners) listener();
};

export const getRenewal = () => shown;

export const subscribeRenewal = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

let slowFills: ReturnType<typeof setTimeout> | undefined;

/**
 * The bars' fills move slowly while light pours into them. Set before React draws the new values (announce comes
 * in the same task as the change), so their CSS transition starts with this length.
 */
const slowBarFills = () => {
  const root = document.documentElement.style;
  root.setProperty("--nudge-fill-dur", `${FILL_MS}ms`);
  root.setProperty("--nudge-fill-ease", FILL_EASE);
  clearTimeout(slowFills);
  slowFills = setTimeout(() => {
    root.removeProperty("--nudge-fill-dur");
    root.removeProperty("--nudge-fill-ease");
  }, FILL_MS + 200);
};

/** Call in the same task as the change of the character, right after it. `still` forces the still state. */
export const announceRenewal = (
  renewal: Renewal,
  { still = lessMotion() }: { still?: boolean } = {},
) => {
  if (!still) slowBarFills();
  const merged = shown ? mergeRenewals(shown.renewal, renewal) : renewal;
  clearTimeout(timer);
  if (!merged) return set(null);
  set(
    shown && merged !== renewal
      ? { ...shown, renewal: merged, version: shown.version + 1 }
      : { renewal: merged, id: nextId++, version: 1, still },
  );
  timer = setTimeout(
    () => set(null),
    shown?.still || still ? STILL_SHOW_MS : RENEWAL_SHOW_MS,
  );
};

export const clearRenewal = () => {
  clearTimeout(timer);
  set(null);
};

export const useRenewal = () =>
  useSyncExternalStore(subscribeRenewal, getRenewal, getRenewal);
