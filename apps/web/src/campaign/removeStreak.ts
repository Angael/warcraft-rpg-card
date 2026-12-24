/**
 * Why: a GM clearing the board after a fight removes one creature after another. Only the first asks; from then on the
 * bins act at once, until the GM does something else (a click anywhere but on a bin) or stops for a while.
 * Use in: RemoveButton. Keep out: the removing itself and React components.
 */
import { useSyncExternalStore } from "react";

const LASTS_MS = 10_000;
/** The next row slides under the pointer: a double click must not take it too. */
const DOUBLE_CLICK_MS = 250;

let isOn = false;
let removedAt = Number.NEGATIVE_INFINITY;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

const isEcho = () => performance.now() - removedAt < DOUBLE_CLICK_MS;

const set = (next: boolean) => {
  if (next === isOn) return;
  isOn = next;
  if (next) document.addEventListener("click", onClick, true);
  else document.removeEventListener("click", onClick, true);
  for (const tell of listeners) tell();
};

function onClick({ target }: MouseEvent) {
  if (isEcho()) return;
  if (!(target instanceof Element && target.closest("[data-remove]")))
    endRemoveStreak();
}

export const endRemoveStreak = () => {
  clearTimeout(timer);
  set(false);
};

/** Runs one removal of the streak, or starts one. */
export const removeInStreak = (remove: () => void) => {
  if (isEcho()) return;
  removedAt = performance.now();
  clearTimeout(timer);
  timer = setTimeout(endRemoveStreak, LASTS_MS);
  set(true);
  remove();
};

const subscribe = (tell: () => void) => {
  listeners.add(tell);
  return () => {
    listeners.delete(tell);
  };
};

/** Whether the bins act without asking now. */
export const useRemoveStreak = () =>
  useSyncExternalStore(
    subscribe,
    () => isOn,
    () => false,
  );
