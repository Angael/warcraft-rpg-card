/**
 * Why: remembers how each wiki list shows its pictures (large cards, small cards, rows) in this browser. Kept per
 * kind, because kinds start from different views. Its own localStorage key; never part of a character save.
 * Use in: WikiFinderPage.
 * Keep out: which views a kind offers and its default (pages/kindFinders.ts).
 */
import type { EntryKind } from "@wrpg/handbook";

/** `gallery`: large picture cards, `tiles`: small ones, `media`: rows with a thumbnail, `list`: compact rows. */
export const LIST_VIEWS = ["gallery", "tiles", "media", "list"] as const;
export type ListView = (typeof LIST_VIEWS)[number];

const STORAGE_KEY = "wrpg-wiki-list-views";

function readAll(): Partial<Record<EntryKind, unknown>> {
  try {
    const parsed: unknown = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) ?? "{}",
    );
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

/** The saved view of a kind, if it is one of the `offered` ones. */
export function readListView(
  kind: EntryKind,
  offered: readonly ListView[],
): ListView | undefined {
  const saved = readAll()[kind];
  return offered.find((view) => view === saved);
}

export function saveListView(kind: EntryKind, view: ListView): void {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...readAll(), [kind]: view }),
    );
  } catch {
    // Storage unavailable (private mode): the choice still works until the page closes.
  }
}
