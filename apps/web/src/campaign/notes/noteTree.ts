/**
 * Why: the GM's notes as rows on screen: which are visible, and where a row lands when it is dropped on another one or
 * moved with the keyboard. Pure, so the moves can be tested without dragging.
 * Use in: NotesTree. Keep out: changing the notes (packages/campaign `applyNoteEdit`).
 */
import { type CampaignNote, childrenOf } from "@wrpg/campaign";

export interface TreeRow {
  note: CampaignNote;
  depth: number;
  hasChildren: boolean;
  isOpen: boolean;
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
    for (const note of byParent.get(parentId) ?? []) {
      const hasChildren = byParent.has(note.id);
      const isOpen = hasChildren && !closed.has(note.id);
      rows.push({ note, depth, hasChildren, isOpen });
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

export type DropPart = "before" | "inside" | "after";

/** `share` = how far down the row the pointer is, 0 to 1. Only notes have an inside. */
export const dropPart = (
  kind: CampaignNote["kind"],
  share: number,
): DropPart =>
  kind === "note"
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
      return above?.kind === "note"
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
