// @vitest-environment happy-dom
/** The GM types, loses the connection and comes back, against an API that keeps its own copy of the notes. */
import {
  type CampaignNote,
  type NoteEdit,
  applyNoteEdit,
} from "@wrpg/campaign";
import { act, createElement } from "react";
import { type Root, createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { CampaignApiError } from "../campaignApi";
import { notesApi } from "./notesApi";
import { type NotesState, editNotes, useCampaignNotes } from "./notesStore";

const ID = "note-0001";
const start: CampaignNote = {
  id: ID,
  parentId: null,
  kind: "note",
  title: "Karczma",
  text: "",
  sharedAt: null,
};
let campaign = 0;
let id: string;
let api: { version: number; notes: CampaignNote[]; edits: NoteEdit[] };
let failWith: Error | null;
let state: NotesState;
let root: Root;

const show = (notesVersion: number) =>
  act(async () =>
    root.render(
      createElement(() => {
        state = useCampaignNotes({ id, role: "gm", notesVersion });
        return null;
      }),
    ),
  );
const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));
const type = (text: string) =>
  act(async () => editNotes(id, { type: "update", id: ID, text }));
const text = () => state.notes?.find((note) => note.id === ID)?.text;

beforeEach(async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.useFakeTimers();
  id = `campaign${++campaign}`;
  api = { version: 1, notes: [start], edits: [] };
  failWith = null;
  vi.spyOn(notesApi, "get").mockImplementation(async () => {
    const { version, notes } = api;
    return { version, notes };
  });
  vi.spyOn(notesApi, "edit").mockImplementation(async (_, edit) => {
    if (failWith) throw failWith;
    api.edits.push(edit);
    api.notes = applyNoteEdit(api.notes, edit, "2026-01-01");
    return ++api.version;
  });
  root = createRoot(document.createElement("div"));
  await show(1);
});
afterEach(async () => {
  await act(async () => root.unmount());
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it("shows typing at once and sends it as one edit after a pause", async () => {
  await type("P");
  await type("Po");
  await type("Pod Gryfem");
  expect(text()).toBe("Pod Gryfem");
  expect(api.edits).toEqual([]);
  await wait(700);
  expect(api.edits).toEqual([{ type: "update", id: ID, text: "Pod Gryfem" }]);
  expect(state.pending).toEqual([]);
  expect(text()).toBe("Pod Gryfem");
  // Its own change needs no second read.
  expect(notesApi.get).toHaveBeenCalledTimes(1);
});

it("keeps the text while there is no connection and sends it later", async () => {
  failWith = new TypeError("unreachable");
  await type("Pod");
  await wait(700);
  expect(state.offline).toBe(true);
  await type("Pod Gryfem");
  expect(text()).toBe("Pod Gryfem");
  failWith = null;
  await wait(4_000);
  expect(api.notes[0]?.text).toBe("Pod Gryfem");
  expect(state.offline).toBe(false);
  expect(state.pending).toEqual([]);
});

it("takes back an edit the API refuses", async () => {
  failWith = new CampaignApiError(400);
  await act(async () => editNotes(id, { type: "remove", id: ID }));
  await wait(10);
  expect(state.refused).toBe(true);
  expect(state.notes).toEqual([start]);
});

it("reads the notes again when another tab changed them", async () => {
  api.notes = [{ ...start, title: "Port" }];
  api.version = 5;
  await show(5);
  expect(state.notes?.[0]?.title).toBe("Port");
});
