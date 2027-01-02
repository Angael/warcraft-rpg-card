/**
 * Why: the GM's notes as rows on screen: which are visible, and where a row lands when it is dropped on another one or
 * moved with the keyboard. Pure, so the moves can be tested without dragging.
 * Use in: NotesTree. Keep out: changing the notes (packages/campaign `applyNoteEdit`).
 */
import {
  type CampaignNote,
  branchIds,
  canHold,
  childrenOf,
} from "@wrpg/campaign";

export interface TreeRow {
  note: CampaignNote;
  depth: number;
  hasChildren: boolean;
  isOpen: boolean;
  /** Which of its siblings it is, from 1, and how many there are: not all rows are on the page for a reader to count. */
  position: number;
  siblings: number;
}

export interface TreePlace {
  parentId: string | null;
  beforeId: string | null;
}

export const treeRows = (
  notes: readonly CampaignNote[],
  closed: ReadonlySet<string>,
): TreeRow[] => {
  const byParent = new Map<string | null, CampaignNote[]>();
  for (const note of notes) {
    const siblings = byParent.get(note.parentId);
    if (siblings) siblings.push(note);
    else byParent.set(note.parentId, [note]);
  }
  const rows: TreeRow[] = [];
  const visit = (parentId: string | null, depth: number) => {
    const siblings = byParent.get(parentId) ?? [];
    for (const [index, note] of siblings.entries()) {
      const hasChildren = byParent.has(note.id);
      const isOpen = hasChildren && !closed.has(note.id);
      rows.push({
        note,
        depth,
        hasChildren,
        isOpen,
        position: index + 1,
        siblings: siblings.length,
      });
      if (isOpen) visit(note.id, depth + 1);
    }
  };
  visit(null, 0);
  return rows;
};

const plain = (text: string) =>
  text
    .toLowerCase()
    .replaceAll("ł", "l")
    .normalize("NFD")
    .replace(/\p{M}/gu, "");

/** Matches in titles first, then in texts. Polish letters can be typed without their marks. */
export const searchNotes = (
  notes: readonly CampaignNote[],
  query: string,
): CampaignNote[] => {
  const words = plain(query).split(/\s+/).filter(Boolean);
  const has = (text: string) => {
    const searched = plain(text);
    return words.every((word) => searched.includes(word));
  };
  const inTitle = notes.filter(({ title }) => has(title));
  return [
    ...inTitle,
    ...notes.filter(
      (note) => !inTitle.includes(note) && has(`${note.title} ${note.text}`),
    ),
  ];
};

/** The names of the notes above this one, from the top. */
export const pathOf = (
  notes: readonly CampaignNote[],
  note: CampaignNote,
): CampaignNote[] => {
  const parent = notes.find(({ id }) => id === note.parentId);
  return parent ? [...pathOf(notes, parent), parent] : [];
};

/** "Nowy folder", or "Nowy folder (2)" beside one: a folder is made first and named after. */
export const newFolderTitle = (
  notes: readonly CampaignNote[],
  parentId: string | null,
): string => {
  const taken = new Set(childrenOf(notes, parentId).map(({ title }) => title));
  const base = "Nowy folder";
  for (let n = 1; ; n++) {
    const title = n === 1 ? base : `${base} (${n})`;
    if (!taken.has(title)) return title;
  }
};

export type DropPart = "before" | "inside" | "after";

/** `share` = how far down the row the pointer is, 0 to 1. Only folders and notes have an inside. */
export const dropPart = (
  kind: CampaignNote["kind"],
  share: number,
): DropPart =>
  canHold(kind)
    ? share < 0.25
      ? "before"
      : share > 0.75
        ? "after"
        : "inside"
    : share < 0.5
      ? "before"
      : "after";

const nextSibling = (
  notes: readonly CampaignNote[],
  note: CampaignNote,
): CampaignNote | undefined => {
  const siblings = childrenOf(notes, note.parentId);
  return siblings[siblings.indexOf(note) + 1];
};

export const placeAt = (
  notes: readonly CampaignNote[],
  row: TreeRow,
  part: DropPart,
): TreePlace => {
  const { note } = row;
  if (part === "inside") return { parentId: note.id, beforeId: null };
  if (part === "before") return { parentId: note.parentId, beforeId: note.id };
  // Right under an open note is its first child.
  if (row.isOpen)
    return {
      parentId: note.id,
      beforeId: childrenOf(notes, note.id)[0]?.id ?? null,
    };
  return {
    parentId: note.parentId,
    beforeId: nextSibling(notes, note)?.id ?? null,
  };
};

/** Alt + arrow: up and down among its siblings, right = into the note above, left = out of its note. */
export const placeByKey = (
  notes: readonly CampaignNote[],
  note: CampaignNote,
  key: string,
): TreePlace | null => {
  const siblings = childrenOf(notes, note.parentId);
  const index = siblings.indexOf(note);
  const above = siblings[index - 1];
  const { parentId } = note;
  switch (key) {
    case "ArrowUp":
      return above ? { parentId, beforeId: above.id } : null;
    case "ArrowDown":
      return siblings[index + 1]
        ? { parentId, beforeId: siblings[index + 2]?.id ?? null }
        : null;
    case "ArrowRight":
      return canHold(above?.kind)
        ? { parentId: above.id, beforeId: null }
        : null;
    case "ArrowLeft": {
      const parent = notes.find(({ id }) => id === parentId);
      return parent
        ? {
            parentId: parent.parentId,
            beforeId: nextSibling(notes, parent)?.id ?? null,
          }
        : null;
    }
    default:
      return null;
  }
};

export interface MoveTarget {
  /** null = the top level. */
  id: string | null;
  title: string;
  /** The folders and notes above it, from the top. */
  path: string;
}

/** Where "Przenieś do…" can put a note: the top level and every folder or note outside its own branch, in tree order. */
export const moveTargets = (
  notes: readonly CampaignNote[],
  id: string,
): MoveTarget[] => {
  const own = branchIds(notes, id);
  const holders = treeRows(notes, new Set())
    .map(({ note }) => note)
    .filter((note) => canHold(note.kind) && !own.has(note.id))
    .map((note) => ({
      id: note.id,
      title: note.title || "Bez tytułu",
      path: pathOf(notes, note)
        .map((above) => above.title || "Bez tytułu")
        .join(" / "),
    }));
  return [{ id: null, title: "Najwyższy poziom", path: "" }, ...holders];
};

/** "132 MB", "4,5 MB", "820 kB", in Polish. */
export const formatBytes = (bytes: number): string => {
  const units = ["B", "kB", "MB", "GB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  const digits = value < 10 && unit > 0 ? 1 : 0;
  return `${value.toLocaleString("pl-PL", { maximumFractionDigits: digits })} ${units[unit]}`;
};
