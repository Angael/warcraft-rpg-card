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
