/**
 * Why: remember the last opened wiki entries (id/name/kind only) so the hub and quick find can offer them
 * without loading the handbook. Stored under its own localStorage key; never touches character saves.
 * Use in: WikiEntryPage (record), HomePage and QuickFindDialog (read).
 * Keep out: anything character-related.
 */
import type { EntryKind } from "@wrpg/handbook";

const STORAGE_KEY = "wrpg-wiki-recent";
const MAX_RECENT = 8;

export interface RecentEntry {
  id: string;
  name: string;
  kind: EntryKind;
}

export function readRecentEntries(): RecentEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (x): x is RecentEntry =>
        typeof x?.id === "string" &&
        typeof x?.name === "string" &&
        typeof x?.kind === "string",
    );
  } catch {
    return [];
  }
}

export function recordRecentEntry(entry: RecentEntry): void {
  try {
    const next = [
      entry,
      ...readRecentEntries().filter((x) => x.id !== entry.id),
    ].slice(0, MAX_RECENT);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable (private mode): recents are a convenience only.
  }
}
