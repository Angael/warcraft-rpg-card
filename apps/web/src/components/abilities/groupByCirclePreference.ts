/**
 * Why: remembers the "Grupuj zdolności" switch of the abilities screen in this browser (off by default).
 * A view preference only, so it has its own localStorage key and never goes into a character save.
 * Use in: AbilitiesTable.
 */
const STORAGE_KEY = "wrpg-abilities-group-by-circle";

export function readGroupByCircle(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function saveGroupByCircle(value: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, value ? "1" : "0");
  } catch {
    // Storage unavailable (private mode): the switch still works until the page closes.
  }
}
