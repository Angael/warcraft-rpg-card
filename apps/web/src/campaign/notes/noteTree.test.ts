import { type CampaignNote, applyNoteEdit } from "@wrpg/campaign";
import { describe, expect, it } from "vitest";
import {
  type TreePlace,
  dropPart,
  formatBytes,
  moveTargets,
  newFolderTitle,
  pathOf,
  placeAt,
  placeByKey,
  searchNotes,
  treeRows,
} from "./noteTree";

const note = (
  id: string,
  parentId: string | null = null,
  extra: Partial<CampaignNote> = {},
): CampaignNote => ({
  id,
  parentId,
  kind: "note",
  title: id,
  text: "",
  sharedAt: null,
  ...extra,
});
const NOTES = [
  note("miasto"),
  note("karczma", "miasto"),
  note("mapa", "miasto", { kind: "image" }),
  note("wątek", null, { text: "Król żyje" }),
];
const OPEN = new Set<string>();
const shape = (notes: CampaignNote[]) =>
  treeRows(notes, OPEN).map((row) => `${" ".repeat(row.depth)}${row.note.id}`);
const move = (id: string, place: TreePlace | null) =>
  place
    ? shape(applyNoteEdit(NOTES, { type: "place", id, ...place }, "now"))
    : null;
const row = (id: string) => {
  const found = treeRows(NOTES, OPEN).find((r) => r.note.id === id);
  if (!found) throw new Error(id);
  return found;
};

describe("noteTree", () => {
  it("lists children under their note, unless it is closed", () => {
    expect(shape(NOTES)).toEqual(["miasto", " karczma", " mapa", "wątek"]);
    expect(treeRows(NOTES, new Set(["miasto"])).map((r) => r.note.id)).toEqual([
      "miasto",
      "wątek",
    ]);
  });

  it("names a new folder apart from the ones beside it", () => {
    expect(newFolderTitle(NOTES, null)).toBe("Nowy folder");
    const notes = [
      ...NOTES,
      note("Nowy folder"),
      note("Nowy folder (2)"),
      note("Nowy folder (3)", "miasto"),
    ];
    expect(newFolderTitle(notes, null)).toBe("Nowy folder (3)");
    expect(newFolderTitle(notes, "miasto")).toBe("Nowy folder");
  });

  it("drops a row before, inside and after another", () => {
    expect(move("wątek", placeAt(NOTES, row("mapa"), "before"))).toEqual([
      "miasto",
      " karczma",
      " wątek",
      " mapa",
    ]);
    expect(move("wątek", placeAt(NOTES, row("karczma"), "inside"))).toEqual([
      "miasto",
      " karczma",
      "  wątek",
      " mapa",
    ]);
    // Under an open note = its first child, where the line is drawn.
    expect(move("wątek", placeAt(NOTES, row("miasto"), "after"))?.[1]).toBe(
      " wątek",
    );
    expect(move("karczma", placeAt(NOTES, row("wątek"), "after"))).toEqual([
      "miasto",
      " mapa",
      "wątek",
      "karczma",
    ]);
  });

  it("has no inside in a picture", () => {
    expect(dropPart("image", 0.5)).toBe("after");
    expect(dropPart("note", 0.5)).toBe("inside");
  });

  it("moves with the keyboard and stops at the ends", () => {
    const key = (id: string, name: string) => {
      const found = NOTES.find((n) => n.id === id);
      return found ? move(id, placeByKey(NOTES, found, name)) : null;
    };
    expect(key("karczma", "ArrowDown")).toEqual([
      "miasto",
      " mapa",
      " karczma",
      "wątek",
    ]);
    expect(key("wątek", "ArrowRight")).toEqual([
      "miasto",
      " karczma",
      " mapa",
      " wątek",
    ]);
    expect(key("karczma", "ArrowLeft")).toEqual([
      "miasto",
      " mapa",
      "karczma",
      "wątek",
    ]);
    expect(key("miasto", "ArrowUp")).toBeNull();
    expect(key("wątek", "ArrowDown")).toBeNull();
  });

  it("finds titles before texts and does not need Polish letters", () => {
    const notes = [...NOTES, note("Krol Lich")];
    expect(searchNotes(notes, "krol").map((n) => n.id)).toEqual([
      "Krol Lich",
      "wątek",
    ]);
    expect(pathOf(NOTES, NOTES[1]).map((n) => n.id)).toEqual(["miasto"]);
  });

  it("drops into a folder like into a note, never into a picture", () => {
    expect(dropPart("folder", 0.5)).toBe("inside");
    expect(dropPart("image", 0.5)).toBe("after");
  });

  it("moves only to places outside the moved branch", () => {
    const notes = [...NOTES, note("teczka", null, { kind: "folder" })];
    expect(moveTargets(notes, "miasto").map((t) => t.id)).toEqual([
      null,
      "wątek",
      "teczka",
    ]);
    expect(moveTargets(notes, "mapa").map((t) => [t.id, t.path])).toEqual([
      [null, ""],
      ["miasto", ""],
      ["karczma", "miasto"],
      ["wątek", ""],
      ["teczka", ""],
    ]);
  });

  it("writes sizes the Polish way", () => {
    expect(formatBytes(132 * 1024 * 1024)).toBe("132 MB");
    expect(formatBytes(4.5 * 1024 * 1024)).toBe("4,5 MB");
    expect(formatBytes(0)).toBe("0 B");
  });
});
