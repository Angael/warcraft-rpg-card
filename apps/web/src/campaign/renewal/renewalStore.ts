/**
 * Why: the one renewal on show right now, outside React so sync code (OwnCampaignSync, the time picker) can
 * announce one. At the table players talk and eat and do not watch the screen, so a renewal waits for them:
 * - one that comes while the page is hidden waits until it is visible again, and only then plays;
 * - after the pour it stays settled (the marks with the reason, the light on the renewed bars) until the player is
 *   back at a page that shows one of its pools: a click, a key, the wheel or the pointer moved `RENEWAL_MOVE_PX` in
 *   all. Then `RENEWAL_LINGER_MS` more, and it fades for `RENEWAL_FADE_MS` (`leaving`);
 * - a pool the player points at has been seen: its own part fades at once (`seen`), the others keep their time;
 * - one that comes while another is on show merges into it (`mergeRenewals`) and starts this wait again, so a burst
 *   of updates is one moment, not a stack of them. The still version (less motion) follows the same rules.
 * Use in: `announceRenewal` from whatever changed the resources; `useRenewal` in RenewalOverlay and the marks
 * on the resource bars. Keep out: deciding what a renewal is (renewal.ts) and drawing it.
 */
import { useSyncExternalStore } from "react";
import { type Pool, type Renewal, mergeRenewals } from "./renewal";
import { FILL_EASE, FILL_MS } from "./renewalScene";

/** How long the settled moment stays after the player's first touch of the page. */
export const RENEWAL_LINGER_MS = 2_000;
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
  /** Pools the player has pointed at: their part has faded already. */
  seen: readonly Pool[];
}

let shown: ShownRenewal | null = null;
/** Came while the page was hidden: plays when it is visible. */
let waiting: { renewal: Renewal; still: boolean } | null = null;
let nextId = 1;
let timer: ReturnType<typeof setTimeout> | undefined;
/** When its last part came: a pour is never cut before it lands. */
let shownAt = 0;
let isBack = false;
let seeTimers: ReturnType<typeof setTimeout>[] = [];
let moved = 0;
let lastPointer: { x: number; y: number } | null = null;
/** The pool under the pointer; at first the one it rested on when the moment came. */
let pointedPool: Pool | null = null;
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

const clearTimers = () => {
  clearTimeout(timer);
  for (const seeTimer of seeTimers) clearTimeout(seeTimer);
  seeTimers = [];
};

const leave = () => {
  if (!shown || shown.leaving) return;
  clearTimers();
  set({ ...shown, leaving: true });
  timer = setTimeout(() => set(null), RENEWAL_FADE_MS);
};

const poolAt = ({ target }: Event): Pool | null =>
  target instanceof Element
    ? ((target.closest<HTMLElement>("[data-renewal-pool]")?.dataset
        .renewalPool as Pool | undefined) ?? null)
    : null;

/** The player can see the moment: the page is on show, nothing covers it and one of its pools is on screen. */
const canBeSeen = () =>
  !!shown &&
  !shown.leaving &&
  isVisible() &&
  !document.querySelector("[data-hides-renewal]") &&
  [...document.querySelectorAll<HTMLElement>("[data-renewal-pool]")].some(
    (element) => {
      if (
        !shown?.renewal.changes.some(
          ({ pool }) => pool === element.dataset.renewalPool,
        ) ||
        element.checkVisibility?.() === false
      )
        return false;
      const { top, bottom } = element.getBoundingClientRect();
      return bottom >= 0 && top <= window.innerHeight;
    },
  );

const back = () => {
  if (isBack) return;
  isBack = true;
  timer = setTimeout(leave, RENEWAL_LINGER_MS);
};

const see = (pool: Pool) => {
  const mark = () => {
    if (
      !shown ||
      shown.leaving ||
      shown.seen.includes(pool) ||
      !shown.renewal.changes.some((change) => change.pool === pool)
    )
      return;
    const seen = [...shown.seen, pool];
    const isAll = shown.renewal.changes.every((change) =>
      seen.includes(change.pool),
    );
    set({ ...shown, seen });
    if (isAll) leave();
  };
  const pouring = shown?.still ? 0 : shownAt + FILL_MS - Date.now();
  if (pouring > 0) seeTimers.push(setTimeout(mark, pouring));
  else mark();
};

const onInteraction = (event: Event) => {
  if (!canBeSeen()) return;
  back();
  const pool = event.type === "keydown" ? null : poolAt(event);
  if (pool) see(pool);
};

const onPointerMove = (event: PointerEvent) => {
  if (!canBeSeen()) return;
  const at = { x: event.clientX, y: event.clientY };
  if (lastPointer)
    moved += Math.hypot(at.x - lastPointer.x, at.y - lastPointer.y);
  lastPointer = at;
  const pool = poolAt(event);
  const isNew = pool !== pointedPool;
  pointedPool = pool;
  const isFar = moved > RENEWAL_MOVE_PX;
  if (isFar) back();
  // Coming onto a pool counts at once; a pointer that already rested there has to move like anywhere else.
  if (pool && (isFar || isNew)) see(pool);
};

let watching = false;
const watchPlayer = () => {
  isBack = false;
  moved = 0;
  lastPointer = null;
  pointedPool =
    (document.querySelector<HTMLElement>("[data-renewal-pool]:hover")?.dataset
      .renewalPool as Pool | undefined) ?? null;
  if (watching) return;
  watching = true;
  for (const type of RENEWAL_INTERACTIONS)
    window.addEventListener(type, onInteraction, {
      capture: true,
      passive: true,
    });
  window.addEventListener("pointermove", onPointerMove, {
    capture: true,
    passive: true,
  });
};
function unwatchPlayer() {
  if (!watching) return;
  watching = false;
  for (const type of RENEWAL_INTERACTIONS)
    window.removeEventListener(type, onInteraction, { capture: true });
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
  // What the player has seen is over: only the rest joins the new part.
  const rest = shown?.renewal.changes.filter(
    ({ pool }) => !shown?.seen.includes(pool),
  );
  const isMerging = !!shown && !!rest?.length;
  const merged =
    shown && rest?.length
      ? mergeRenewals({ ...shown.renewal, changes: rest }, renewal)
      : renewal;
  clearTimers();
  if (!merged) return set(null);
  shownAt = Date.now();
  set(
    shown && isMerging
      ? {
          ...shown,
          renewal: merged,
          version: shown.version + 1,
          leaving: false,
          seen: [],
        }
      : {
          renewal: merged,
          id: nextId++,
          version: 1,
          still,
          leaving: false,
          seen: [],
        },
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
  clearTimers();
  waiting = null;
  document.removeEventListener("visibilitychange", onVisibility);
  set(null);
};

export const useRenewal = () =>
  useSyncExternalStore(subscribeRenewal, getRenewal, getRenewal);
