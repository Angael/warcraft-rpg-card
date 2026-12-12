/**
 * Why: the one renewal on show right now, outside React so sync code (OwnCampaignSync, the time picker) can
 * announce one. At the table players talk and eat and do not watch the screen, so a renewal waits for them:
 * - one that comes while the page is hidden waits until it is visible again, and only then plays;
 * - after the pour it stays settled (the marks with the reason, the light on the renewed bars) until the player
 *   touches the page (`RENEWAL_INTERACTIONS`, or moves the pointer `RENEWAL_MOVE_PX` in all), then
 *   `RENEWAL_LINGER_MS` more, then fades for `RENEWAL_FADE_MS` (`leaving`);
 * - one that comes while another is on show merges into it (`mergeRenewals`) and starts this wait again, so a burst
 *   of updates is one moment, not a stack of them. The still version (less motion) follows the same rules.
 * Use in: `announceRenewal` from whatever changed the resources; `useRenewal` in RenewalOverlay and the marks
 * on the resource bars. Keep out: deciding what a renewal is (renewal.ts) and drawing it.
 */
import { useSyncExternalStore } from "react";
import { type Renewal, mergeRenewals } from "./renewal";
import { FILL_EASE, FILL_MS } from "./renewalScene";

/** How long the settled moment stays after the player's first touch of the page. */
export const RENEWAL_LINGER_MS = 8_000;
/** How long it fades when it goes (marks and light alike). */
export const RENEWAL_FADE_MS = 500;
/** A pointer moved this far in all (px) counts as the player being back; a nudge of the table does not. */
export const RENEWAL_MOVE_PX = 40;
/** What counts as the player being at the page (besides moving the pointer far enough), while it is visible. */
export const RENEWAL_INTERACTIONS = [
  "pointerdown",
  "keydown",
  "wheel",
  "touchstart",
] as const;

const lessMotion = () =>
  globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
const isVisible = () =>
  typeof document === "undefined" || document.visibilityState === "visible";

export interface ShownRenewal {
  renewal: Renewal;
  /** One per moment: a merged part keeps it. */
  id: number;
  /** Grows with every merged part. */
  version: number;
  /** Nothing moves: a still, clear state (the player asked for less motion). */
  still: boolean;
  /** Fading out: gone after `RENEWAL_FADE_MS`. */
  leaving: boolean;
}

let shown: ShownRenewal | null = null;
/** Came while the page was hidden: plays when it is visible. */
let waiting: { renewal: Renewal; still: boolean } | null = null;
let nextId = 1;
let timer: ReturnType<typeof setTimeout> | undefined;
let moved = 0;
let lastPointer: { x: number; y: number } | null = null;
const listeners = new Set<() => void>();

const set = (next: ShownRenewal | null) => {
  shown = next;
  if (!next) unwatchPlayer();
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

// ---------- waiting for the player ----------

const leave = () => {
  if (!shown) return;
  set({ ...shown, leaving: true });
  timer = setTimeout(() => set(null), RENEWAL_FADE_MS);
};

const onBack = () => {
  if (!isVisible() || !shown) return;
  unwatchPlayer();
  clearTimeout(timer);
  timer = setTimeout(leave, RENEWAL_LINGER_MS);
};

const onPointerMove = (event: PointerEvent) => {
  if (!isVisible()) return;
  const at = { x: event.clientX, y: event.clientY };
  if (lastPointer)
    moved += Math.hypot(at.x - lastPointer.x, at.y - lastPointer.y);
  lastPointer = at;
  if (moved > RENEWAL_MOVE_PX) onBack();
};

let watching = false;
const watchPlayer = () => {
  moved = 0;
  lastPointer = null;
  if (watching) return;
  watching = true;
  for (const type of RENEWAL_INTERACTIONS)
    window.addEventListener(type, onBack, { capture: true, passive: true });
  window.addEventListener("pointermove", onPointerMove, {
    capture: true,
    passive: true,
  });
};
function unwatchPlayer() {
  if (!watching) return;
  watching = false;
  for (const type of RENEWAL_INTERACTIONS)
    window.removeEventListener(type, onBack, { capture: true });
  window.removeEventListener("pointermove", onPointerMove, { capture: true });
}

// ---------- the page being hidden ----------

const onVisibility = () => {
  if (!isVisible() || !waiting) return;
  document.removeEventListener("visibilitychange", onVisibility);
  const { renewal, still } = waiting;
  waiting = null;
  show(renewal, still);
};

const show = (renewal: Renewal, still: boolean) => {
  const merged = shown ? mergeRenewals(shown.renewal, renewal) : renewal;
  clearTimeout(timer);
  if (!merged) return set(null);
  set(
    shown && merged !== renewal
      ? {
          ...shown,
          renewal: merged,
          version: shown.version + 1,
          leaving: false,
        }
      : { renewal: merged, id: nextId++, version: 1, still, leaving: false },
  );
  watchPlayer();
};

/** Call in the same task as the change of the character, right after it. `still` forces the still state. */
export const announceRenewal = (
  renewal: Renewal,
  { still = lessMotion() }: { still?: boolean } = {},
) => {
  if (!isVisible()) {
    // Nobody sees it now: it plays when they come back, as one moment with whatever else comes meanwhile.
    if (waiting) {
      const merged = mergeRenewals(waiting.renewal, renewal);
      waiting = merged ? { renewal: merged, still: waiting.still } : null;
    } else {
      waiting = { renewal, still };
      document.addEventListener("visibilitychange", onVisibility);
    }
    return;
  }
  if (!still) slowBarFills();
  show(renewal, still);
};

export const clearRenewal = () => {
  clearTimeout(timer);
  waiting = null;
  document.removeEventListener("visibilitychange", onVisibility);
  set(null);
};

export const useRenewal = () =>
  useSyncExternalStore(subscribeRenewal, getRenewal, getRenewal);
