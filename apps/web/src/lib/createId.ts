/**
 * Why: a random id for something the player adds. `randomUUID` is missing on plain http (dev server on a phone).
 * Use in: inventory items and notes.
 */
export const createId = (): string =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
