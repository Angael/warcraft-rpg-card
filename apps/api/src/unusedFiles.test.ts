import { expect, spyOn, test } from "bun:test";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { newNoteId } from "@wrpg/campaign";
import { openDb } from "./db.ts";
import { table } from "./testTable.ts";
import { UNUSED_DAYS, removeUnusedFiles } from "./unusedFiles.ts";

const PNG = Buffer.from("\x89PNG\r\n\x1a\n0000 a map", "latin1");
const THUMB = Buffer.from("RIFF0000WEBP a small map", "latin1");
const DAY = 24 * 60 * 60 * 1000;

async function filesTable() {
  const t = await table();
  const start = Date.now() + 1000;
  /** The check as it would run `days` from now. */
  const check = (days: number, db = t.db) =>
    removeUnusedFiles(db, t.filesDir, start + days * DAY).sort();
  const put = (path: string) => {
    const full = join(t.filesDir, path);
    mkdirSync(join(full, ".."), { recursive: true });
    writeFileSync(full, PNG);
    return path;
  };
  const has = (path: string) => existsSync(join(t.filesDir, path));
  const upload = async (id = newNoteId()) => {
    const form = new FormData();
    form.set("id", id);
    form.set("title", "Mapa");
    form.set("width", "40");
    form.set("height", "30");
    form.set("file", new File([PNG], "map.png"));
    form.set("thumb", new File([THUMB], "thumb"));
    const response = await t.app.request(`/api/campaigns/${t.id}/notes/files`, {
      method: "POST",
      headers: t.gm.headers,
      body: form,
    });
    expect(response.status).toBe(200);
    return id;
  };
  return { ...t, check, put, has, upload };
}

test("used files stay forever: pictures, small versions, videos, copies and the cover", async () => {
  const { app, gm, id, check, upload, has } = await filesTable();
  const picture = await upload();
  const copy = newNoteId();
  const video = newNoteId();
  const edit = (body: object) =>
    gm.request(`campaigns/${id}/notes`, "POST", body);
  await edit({ type: "duplicate", id: picture, ids: { [picture]: copy } });
  const send = (path: string, body: Uint8Array<ArrayBuffer>) =>
    app.request(`/api/campaigns/${id}/${path}`, {
      method: "PUT",
      headers: gm.headers,
      body,
    });
  const mp4 = Buffer.from("\0\0\0\x18ftypisom0000 a film", "latin1");
  expect((await send(`notes/files/${video}`, mp4)).status).toBe(200);
  expect((await send("cover", PNG)).status).toBe(200);

  for (const days of [0, 1, UNUSED_DAYS, UNUSED_DAYS * 2, 5000])
    expect(check(days)).toEqual([]);
  for (const name of [picture, `${picture}.thumb`, copy, `${copy}.thumb`])
    expect(has(`${id}/${name}`)).toBe(true);
  expect(has(`${id}/${video}`)).toBe(true);
  expect(has(`${id}/cover`)).toBe(true);
  const served = await gm.request(`campaigns/${id}/notes/${picture}/file`);
  expect(Buffer.from(await served.arrayBuffer())).toEqual(PNG);
});

test("files of a deleted campaign go after the wait, other campaigns keep theirs", async () => {
  const { db, id, gm, check, upload, has, put } = await filesTable();
  const kept = await upload();
  const gone = db.createCampaign("Druga", gm.id);
  const files = [`${gone}/${newNoteId()}`, `${gone}/cover`].map(put).sort();
  // The row goes, the files stay: the server stopped half way.
  db.deleteCampaign(gone);

  expect(check(0)).toEqual([]);
  expect(check(UNUSED_DAYS - 1)).toEqual([]);
  expect(files.every(has)).toBe(true);
  expect(check(UNUSED_DAYS)).toEqual(files);
  expect(has(gone)).toBe(false);
  expect(has(`${id}/${kept}`)).toBe(true);
  // Nothing left to remember.
  expect(check(UNUSED_DAYS + 1)).toEqual([]);
  expect(db.unusedFileMarks().size).toBe(0);
});

test("leftovers inside a living campaign go: a removed note, a removed cover, a cut off upload", async () => {
  const { id, check, upload, has, put } = await filesTable();
  const kept = await upload();
  const note = newNoteId();
  const files = [note, `${note}.thumb`, `${newNoteId()}.part`, "cover"]
    .map((name) => put(`${id}/${name}`))
    .sort();
  check(0);
  expect(check(UNUSED_DAYS)).toEqual(files);
  expect(has(`${id}/${kept}`)).toBe(true);
  expect(has(`${id}/${kept}.thumb`)).toBe(true);
});

test("the first check never deletes, however old the file is", async () => {
  const { check, put, has } = await filesTable();
  const file = put(`old-campaign/${newNoteId()}`);
  expect(check(5000)).toEqual([]);
  expect(has(file)).toBe(true);
});

test("a file used again, or written again, waits from the beginning", async () => {
  const { db, gm, id, check, put, has, upload } = await filesTable();
  const note = newNoteId();
  put(`${id}/${note}`);
  check(0);
  await upload(note);
  expect(check(UNUSED_DAYS)).toEqual([]);
  // Unused again: the first mark no longer counts.
  db.updateNotes(id, () => []);
  expect(check(UNUSED_DAYS + 1)).toEqual([]);
  expect(check(UNUSED_DAYS * 2)).toEqual([]);
  expect(has(`${id}/${note}`)).toBe(true);

  // An old mark on a file written just now (an upload whose note is not stored yet).
  const fresh = put(`${id}/${newNoteId()}`);
  db.replaceUnusedFileMarks(new Map([[fresh, 0]]));
  expect(check(UNUSED_DAYS - 1)).toEqual([]);
  expect(has(fresh)).toBe(true);
  expect((await gm.request(`campaigns/${id}/notes`)).status).toBe(200);
});

test("an empty or restored database does not take the files with it", async () => {
  const { id, check, upload, has } = await filesTable();
  const picture = await upload();
  check(0);
  const empty = openDb(":memory:");
  expect(check(100, empty)).toEqual([]);
  expect(check(100 + UNUSED_DAYS - 1, empty)).toEqual([]);
  // The right database is back in time: nothing is missing.
  expect(check(200)).toEqual([]);
  expect(has(`${id}/${picture}`)).toBe(true);
});

test("a database that cannot answer deletes nothing", async () => {
  const { db, check, put, has } = await filesTable();
  const file = put(`gone-campaign/${newNoteId()}`);
  check(0);
  const broken = {
    ...db,
    usesNoteFile: () => {
      throw new Error("disk I/O error");
    },
  };
  expect(() => check(UNUSED_DAYS, broken)).toThrow("disk I/O error");
  expect(has(file)).toBe(true);
});

test("the database is asked again right before deleting", async () => {
  const { db, check, put, has } = await filesTable();
  const file = put(`gone-campaign/${newNoteId()}`);
  check(0);
  let asked = 0;
  const changing = { ...db, usesNoteFile: () => ++asked > 1 };
  expect(check(UNUSED_DAYS, changing)).toEqual([]);
  expect(asked).toBe(2);
  expect(has(file)).toBe(true);
});

test("files the app did not write, and links, are never touched", async () => {
  const { filesDir, id, check, upload, put, has } = await filesTable();
  const picture = await upload();
  const files = [
    "readme.txt",
    "gone-campaign/notes.txt",
    "gone-campaign/short",
    `gone-campaign/${newNoteId()}.bak`,
    `gone-campaign/deeper/${newNoteId()}`,
    `.backup/${newNoteId()}`,
  ].map(put);
  const link = `gone-campaign/${newNoteId()}`;
  symlinkSync(join(filesDir, id, picture), join(filesDir, link));
  symlinkSync(join(filesDir, id), join(filesDir, "linked-campaign"));
  check(0);
  expect(check(5000)).toEqual([]);
  expect([...files, link].every(has)).toBe(true);
  expect(readFileSync(join(filesDir, id, picture))).toEqual(PNG);
});

test("no files folder yet is fine, and a file that cannot be deleted does not stop the rest", async () => {
  const { filesDir, db, put, check } = await filesTable();
  rmSync(filesDir, { recursive: true });
  expect(check(0)).toEqual([]);

  const [a, b] = [newNoteId(), newNoteId()].map((n) => put(`gone/${n}`)).sort();
  check(0);
  const log = spyOn(console, "error").mockImplementation(() => {});
  // `a` disappears between the listing and the delete.
  const racing = {
    ...db,
    replaceUnusedFileMarks: (marks: ReadonlyMap<string, number>) => {
      db.replaceUnusedFileMarks(marks);
      rmSync(join(filesDir, a as string));
    },
  };
  expect(check(UNUSED_DAYS, racing as unknown as typeof db)).toEqual([
    b as string,
  ]);
  expect(log).toHaveBeenCalledTimes(1);
  log.mockRestore();
});
