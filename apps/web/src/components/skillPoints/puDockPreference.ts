/**
 * Why: remembers in this browser that the floating PU card was put away, and at which level of which character.
 * A view preference only, so it has its own localStorage key and never goes into a character save.
 * Use in: PuDock.
 */
const STORAGE_KEY = "wrpg-pu-dock-put-away";

/** "character name:level", or null when it is not put away. */
export function readPutAway(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function savePutAway(value: string | null): void {
  try {
    if (value) window.localStorage.setItem(STORAGE_KEY, value);
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage unavailable (private mode): it stays put away until the page closes.
  }
}
