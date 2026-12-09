import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type CampaignNote,
  type NoteEdit,
  applyNoteEdit,
  childrenOf,
  fileTypeOf,
  notesForPlayers,
  parseNoteEdit,
} from "./notes.ts";

const id = (name: string) => `${name}-000000`;
const note = (
  name: string,
  parent: string | null = null,
  extra: Partial<CampaignNote> = {},
): CampaignNote => ({
  id: id(name),
  parentId: parent && id(parent),
  kind: "note",
  title: name,
  text: "",
  sharedAt: null,
  ...extra,
});
const NOW = "2026-01-01T00:00:00.000Z";
const names = (notes: CampaignNote[], parent: string | null = null) =>
  childrenOf(notes, parent && id(parent)).map(({ title }) => title);

const city = [
  note("city"),
  note("inn", "city"),
  note("owner", "inn"),
  note("map", "city", { kind: "image" }),
  note("plot"),
];
const place = (
  name: string,
  parent: string | null,
  before: string | null = null,
): NoteEdit => ({
  type: "place",
  id: id(name),
  parentId: parent && id(parent),
  beforeId: before && id(before),
});

test("a note moves between parents with everything in it and lands before the chosen one", () => {
  const moved = applyNoteEdit(city, place("inn", null, "plot"), NOW);
  assert.deepEqual(names(moved), ["city", "inn", "plot"]);
  assert.deepEqual(names(moved, "inn"), ["owner"]);
  assert.deepEqual(names(moved, "city"), ["map"]);
});

test("a note never ends up inside itself, and a picture holds nothing", () => {
  assert.equal(applyNoteEdit(city, place("city", "owner"), NOW), city);
  assert.equal(applyNoteEdit(city, place("city", "city"), NOW), city);
  const onPicture = applyNoteEdit(city, place("owner", "map"), NOW);
  assert.deepEqual(names(onPicture), ["city", "plot", "owner"]);
});

test("an edit applied twice changes nothing the second time", () => {
  const edits: NoteEdit[] = [
    {
      type: "add",
      id: id("new"),
      title: "new",
      text: "",
      parentId: null,
      beforeId: null,
    },
    { type: "update", id: id("inn"), text: "Pod Gryfem" },
    { type: "share", id: id("map"), shared: true },
    place("plot", "city", "inn"),
    { type: "remove", id: id("inn") },
  ];
  let notes = city;
  for (const edit of edits) {
    const next = applyNoteEdit(notes, edit, NOW);
    assert.notEqual(next, notes);
    assert.equal(applyNoteEdit(next, edit, "later"), next);
    notes = next;
  }
  assert.deepEqual(names(notes, "city"), ["plot", "map"]);
  assert.ok(!notes.some(({ title }) => title === "owner"));
});

test("players get what is shared, newest first, without its place in the tree", () => {
  const notes = [
    note("city", null, { text: "secret" }),
    note("old", "city", { sharedAt: "2026-01-01T00:00:00.000Z" }),
    note("new", "city", { sharedAt: "2026-01-02T00:00:00.000Z" }),
  ];
  const seen = notesForPlayers(notes);
  assert.deepEqual(names(seen), ["new", "old"]);
  assert.ok(!JSON.stringify(seen).includes(id("city")));
});

test("bad edits are refused", () => {
  assert.equal(parseNoteEdit({ type: "remove", id: "../../etc" }), null);
  assert.equal(parseNoteEdit({ type: "share", id: id("a"), shared: 1 }), null);
  assert.equal(
    parseNoteEdit({ type: "update", id: id("a"), text: "x".repeat(50_001) }),
    null,
  );
  assert.deepEqual(parseNoteEdit({ type: "remove", id: id("a"), x: 1 }), {
    type: "remove",
    id: id("a"),
  });
});

test("a file is what its bytes say", () => {
  const bytes = (text: string) =>
    Uint8Array.from(text, (char) => char.charCodeAt(0));
  assert.equal(fileTypeOf(bytes("RIFF1234WEBPVP8 ")), "image/webp");
  assert.equal(fileTypeOf(bytes("\0\0\0 ftypavif")), "image/avif");
  assert.equal(fileTypeOf(bytes("%PDF-1.7")), "application/pdf");
  assert.equal(fileTypeOf(bytes("<svg onload=alert(1)>")), null);
  assert.equal(fileTypeOf(bytes("<html>")), null);
});

test("a folder holds anything, has no text and is never shown on its own", () => {
  const add: NoteEdit = {
    type: "add",
    id: id("box"),
    kind: "folder",
    title: "box",
    text: "ignored",
    parentId: null,
    beforeId: null,
  };
  let notes = applyNoteEdit(city, add, NOW);
  const box = notes.find((n) => n.id === id("box"));
  assert.equal(box?.kind, "folder");
  assert.equal(box?.text, "");
  notes = applyNoteEdit(notes, place("plot", "box"), NOW);
  assert.deepEqual(names(notes, "box"), ["plot"]);
  assert.equal(
    applyNoteEdit(notes, { type: "update", id: id("box"), text: "x" }, NOW),
    notes,
  );
  assert.equal(
    applyNoteEdit(notes, { type: "share", id: id("box"), shared: true }, NOW),
    notes,
  );
  assert.equal(parseNoteEdit({ ...add, kind: "image" }), null);
  assert.deepEqual(parseNoteEdit({ ...add }), { ...add, text: "" });
});

test("a duplicate copies the whole branch right after the original, hidden", () => {
  const shared = applyNoteEdit(
    city,
    { type: "share", id: id("map"), shared: true },
    NOW,
  );
  const edit: NoteEdit = {
    type: "duplicate",
    id: id("city"),
    ids: {
      [id("city")]: id("city2"),
      [id("inn")]: id("inn2"),
      [id("owner")]: id("owner2"),
      [id("map")]: id("map2"),
    },
  };
  const notes = applyNoteEdit(shared, edit, NOW);
  assert.deepEqual(names(notes), ["city", "city (kopia)", "plot"]);
  assert.deepEqual(names(notes, "city2"), ["inn", "map"]);
  assert.deepEqual(names(notes, "inn2"), ["owner"]);
  assert.equal(notes.find((n) => n.id === id("map2"))?.sharedAt, null);
  assert.equal(notes.find((n) => n.id === id("map"))?.sharedAt, NOW);
  // Twice = once.
  assert.equal(applyNoteEdit(notes, edit, NOW), notes);
  // Ids that miss a part of the branch, or that are taken, do nothing.
  const partial: NoteEdit = {
    type: "duplicate",
    id: id("inn"),
    ids: { [id("inn")]: id("inn3") },
  };
  assert.equal(applyNoteEdit(city, partial, NOW), city);
  const taken: NoteEdit = {
    type: "duplicate",
    id: id("plot"),
    ids: { [id("plot")]: id("city") },
  };
  assert.equal(applyNoteEdit(city, taken, NOW), city);
  assert.equal(
    parseNoteEdit({ type: "duplicate", id: id("a"), ids: { x: "../" } }),
    null,
  );
});

test("videos are told by their bytes too", () => {
  const bytes = (text: string) =>
    Uint8Array.from(text, (char) => char.charCodeAt(0));
  assert.equal(fileTypeOf(bytes("\0\0\0\x20ftypisom0000")), "video/mp4");
  assert.equal(fileTypeOf(bytes("\0\0\0\x20ftypmp420000")), "video/mp4");
  assert.equal(fileTypeOf(bytes("\0\0\0\x14ftypqt  0000")), "video/quicktime");
  assert.equal(fileTypeOf(bytes("\0\0\0\x20ftypheic0000")), null);
  assert.equal(
    fileTypeOf(bytes("\x1a\x45\xdf\xa3\x9f\x42\x86\x81\x01\x42\x82\x84webm")),
    "video/webm",
  );
  assert.equal(
    fileTypeOf(bytes("\x1a\x45\xdf\xa3\x9f\x42\x82\x88matroska")),
    null,
  );
});

const drawing = [
  {
    id: "a1",
    kind: "arrow" as const,
    tone: "danger" as const,
    points: [0, 0, 10, 10],
  },
];
const picture = (notes: CampaignNote[]) =>
  notes.find((n) => n.id === id("map"));

test("a picture becomes a map and gets a drawing; a note gets neither", () => {
  const map = { perPx: 0.1, unit: "km" as const, perDay: 30 };
  let notes = applyNoteEdit(city, { type: "map", id: id("map"), map }, NOW);
  notes = applyNoteEdit(notes, { type: "draw", id: id("map"), drawing }, NOW);
  assert.deepEqual(picture(notes)?.map, map);
  assert.deepEqual(picture(notes)?.drawing, drawing);
  const again = { type: "draw", id: id("map"), drawing } as const;
  assert.equal(applyNoteEdit(notes, again, NOW), notes);
  const onNote = { type: "draw", id: id("inn"), drawing } as const;
  assert.equal(applyNoteEdit(notes, onNote, NOW), notes);
  const cleared = applyNoteEdit(
    notes,
    { type: "draw", id: id("map"), drawing: [] },
    NOW,
  );
  assert.equal("drawing" in (picture(cleared) ?? {}), false);
  const unmapped = applyNoteEdit(
    notes,
    { type: "map", id: id("map"), map: null },
    NOW,
  );
  assert.equal(picture(unmapped)?.map, undefined);
});

test("players get the drawing only when the picture is shared with it", () => {
  const share = (shared: boolean, drawing?: boolean): NoteEdit => ({
    type: "share",
    id: id("map"),
    shared,
    ...(drawing === undefined ? {} : { drawing }),
  });
  const drawn = applyNoteEdit(
    city,
    { type: "draw", id: id("map"), drawing },
    NOW,
  );
  const withIt = applyNoteEdit(drawn, share(true, true), NOW);
  assert.deepEqual(notesForPlayers(withIt)[0]?.drawing, drawing);
  const without = applyNoteEdit(withIt, share(true, false), NOW);
  assert.notEqual(without, withIt);
  assert.equal(notesForPlayers(without)[0]?.drawing, undefined);
  assert.equal("drawingHidden" in (notesForPlayers(without)[0] ?? {}), false);
  assert.equal(applyNoteEdit(without, share(true, false), NOW), without);
  // Shown again later without saying how: the choice stays.
  const again = applyNoteEdit(
    applyNoteEdit(without, share(false), NOW),
    share(true),
    NOW,
  );
  assert.equal(notesForPlayers(again)[0]?.drawing, undefined);
});

test("map and draw edits are checked on the way in", () => {
  const map = id("map");
  assert.equal(
    parseNoteEdit({ type: "draw", id: map, drawing: [{ id: "x" }] }),
    null,
  );
  assert.equal(
    parseNoteEdit({ type: "map", id: map, map: { perPx: 0 } }),
    null,
  );
  assert.deepEqual(parseNoteEdit({ type: "map", id: map, map: null }), {
    type: "map",
    id: map,
    map: null,
  });
  assert.deepEqual(
    parseNoteEdit({ type: "share", id: map, shared: true, drawing: false }),
    { type: "share", id: map, shared: true, drawing: false },
  );
});
