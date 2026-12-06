/** Builds the shared name and relationship lookups for full and summary wiki indexes. */
import { foldText } from "@/lib/fuzzy";
import type { EntryKind } from "@wrpg/handbook";

export const normalizeName = foldText;

export interface LinkTarget {
  id: string;
  kind: EntryKind;
  name: string;
}

interface RelatedEntry extends LinkTarget {
  parentId?: string;
  refs?: string[];
}

function push<K, V>(map: Map<K, V[]>, key: K, value: V) {
  const list = map.get(key);
  if (list) list.push(value);
  else map.set(key, [value]);
}

function levelOf(entry: RelatedEntry): number | undefined {
  return "level" in entry && typeof entry.level === "number"
    ? entry.level
    : undefined;
}

export function buildEntryLookups<Entry extends RelatedEntry>(
  sourceEntries: readonly Entry[],
  retiredIds: Readonly<Record<string, string>>,
) {
  const entries: Entry[] = [];
  const byId = new Map<string, Entry>();
  const children = new Map<string, Entry[]>();
  const byKind = new Map<EntryKind, Entry[]>();
  const byName = new Map<string, Entry[]>();
  for (const entry of sourceEntries) {
    if (byId.has(entry.id)) continue;
    entries.push(entry);
    byId.set(entry.id, entry);
    push(byKind, entry.kind, entry);
    push(byName, normalizeName(entry.name), entry);
    if (entry.parentId) push(children, entry.parentId, entry);
  }
  for (const [oldId, newId] of Object.entries(retiredIds)) {
    const target = byId.get(newId);
    if (target && !byId.has(oldId)) byId.set(oldId, target);
  }
  // Source order can put a lower level after a higher one on the page.
  for (const list of children.values())
    if (list.every((entry) => levelOf(entry) !== undefined))
      list.sort((a, b) => levelOf(a)! - levelOf(b)!);
  return { entries, byId, children, byKind, byName };
}

export function buildBackrefs<Entry extends RelatedEntry>(
  entries: readonly Entry[],
): Map<string, Entry[]> {
  const map = new Map<string, Entry[]>();
  for (const entry of entries)
    for (const ref of entry.refs ?? []) push(map, ref, entry);
  return map;
}
