/**
 * Why: remembers which way the GM last said how time passes: how long, or until which hour.
 * A view preference only, so it has its own localStorage key and never goes into a campaign or a character save.
 * Use in: TimePassed (read when the panel opens, saved on every change of the tile).
 */
export type TimeMode = "amount" | "until";

const STORAGE_KEY = "wrpg:time-mode:v1";

export const readTimeMode = (): TimeMode => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "until"
      ? "until"
      : "amount";
  } catch {
    return "amount";
  }
};

export const saveTimeMode = (mode: TimeMode): void => {
  try {
    window.localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // Storage may be blocked; the choice then lasts while the panel is open.
  }
};
