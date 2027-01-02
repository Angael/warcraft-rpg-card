import { Database } from "bun:sqlite";
import { expect, test } from "bun:test";
import { existsSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import {
  type CampaignNote,
  type CampaignNotes,
  type NoteEdit,
  type Shape,
  newNoteId,
} from "@wrpg/campaign";
import { campaignNotesQueries } from "./campaignNotesDb.ts";
import { table } from "./testTable.ts";

const PNG = Buffer.from("\x89PNG\r\n\x1a\n0000 a map", "latin1");
const THUMB = Buffer.from("RIFF0000WEBP a small map", "latin1");

async function notesTable() {
  const t = await table();
  const path = `campaigns/${t.id}/notes`;
  type User = typeof t.gm;
  const read = async (user: User) =>
    (await (await user.request(path)).json()) as CampaignNotes;
  const edit = (edit: NoteEdit, user = t.gm) =>
    user.request(path, "POST", edit);
  const add = async (title: string, parentId: string | null = null) => {
    const id = newNoteId();
    const added = await edit({
      type: "add",
      id,
      title,
      text: `${title} text`,
      parentId,
      beforeId: null,
    });
    expect(added.status).toBe(200);
    return id;
  };
  const upload = async (
    file: Uint8Array<ArrayBuffer> = PNG,
    fields: Record<string, string> = {},
    user = t.gm,
  ) => {
    const id = fields.id ?? newNoteId();
    const form = new FormData();
    form.set("id", id);
    form.set("title", "Mapa");
    form.set("width", "4000");
    form.set("height", "3000");
    for (const [key, value] of Object.entries(fields)) form.set(key, value);
    form.set("file", new File([file], "map.svg", { type: "image/svg+xml" }));
    form.set("thumb", new File([THUMB], "thumb"));
    const response = await t.app.request(`/api/${path}/files`, {
      method: "POST",
      headers: user.headers,
      body: form,
    });
    return { id, status: response.status };
  };
  const stored = () => {
    const folder = join(t.filesDir, t.id);
    return existsSync(folder) ? readdirSync(folder).sort() : [];
  };
  return { ...t, path, read, edit, add, upload, stored };
}

test("the GM keeps a tree and players see only what is on the table", async () => {
  const { gm, ala, stranger, id, path, read, edit, add } = await notesTable();
  const city = await add("Miasto");
  const inn = await add("Karczma", city);
  expect((await read(gm)).notes.map((n) => [n.title, n.parentId])).toEqual([
    ["Miasto", null],
    ["Karczma", city],
  ]);
  expect(await read(ala)).toEqual({ version: 0, notes: [] });
  expect((await ala.campaign(id)).notesVersion).toBe(0);

  await edit({ type: "share", id: inn, shared: true });
  const seen = await read(ala);
  expect(seen.notes.map((n) => [n.title, n.parentId])).toEqual([
    ["Karczma", null],
  ]);
  expect(JSON.stringify(seen)).not.toContain(city);
  expect((await ala.campaign(id)).notesVersion).toBe(seen.version);
  expect((await gm.campaign(id)).notesVersion).toBe((await read(gm)).version);

  // Work under the table leaves the players' version alone.
  await edit({ type: "update", id: city, text: "Tajne" });
  expect((await read(ala)).version).toBe(seen.version);
  await edit({ type: "share", id: inn, shared: false });
  expect((await read(ala)).notes).toEqual([]);
  expect((await read(ala)).version).toBeGreaterThan(seen.version);

  expect((await edit({ type: "remove", id: city }, ala)).status).toBe(403);
  expect((await edit({ type: "remove", id: city }, stranger)).status).toBe(404);
  expect((await stranger.request(path)).status).toBe(404);
  expect((await gm.request(path, "POST", { type: "x" })).status).toBe(400);
});

test("order and nesting survive, a repeated edit does nothing", async () => {
  const { gm, read, edit, add } = await notesTable();
  const a = await add("A");
  const b = await add("B");
  const c = await add("C");
  const titles = async () => (await read(gm)).notes.map((n) => n.title);
  await edit({ type: "place", id: c, parentId: null, beforeId: a });
  expect(await titles()).toEqual(["C", "A", "B"]);
  const { version } = await read(gm);
  await edit({ type: "place", id: c, parentId: null, beforeId: a });
  expect((await read(gm)).version).toBe(version);
  await edit({ type: "place", id: a, parentId: b, beforeId: null });
  await edit({ type: "remove", id: b });
  expect(await titles()).toEqual(["C"]);
});

test("a note's day is stored and reaches players only with the note", async () => {
  const { gm, ala, read, edit, add } = await notesTable();
  const plan = await add("Plan");
  await edit({ type: "pin", id: plan, day: 12_126 });
  await edit({ type: "update", id: plan, text: "Nowa treść" });
  expect((await read(gm)).notes[0].day).toBe(12_126);
  expect((await read(ala)).notes).toEqual([]);
  expect(
    (await edit({ type: "pin", id: plan, day: 1 }, ala)).status,
  ).toBeGreaterThanOrEqual(400);

  await edit({ type: "share", id: plan, shared: true });
  expect((await read(ala)).notes[0].day).toBe(12_126);
  await edit({ type: "pin", id: plan, day: null });
  expect((await read(gm)).notes[0].day).toBeUndefined();
});

test("a picture is private until shared and its type comes from its bytes", async () => {
  const { app, gm, ala, stranger, path, read, edit, upload, stored } =
    await notesTable();
  const { id, status } = await upload();
  expect(status).toBe(200);
  expect((await read(gm)).notes[0]).toEqual({
    id,
    parentId: null,
    kind: "image",
    title: "Mapa",
    text: "",
    sharedAt: null,
    file: { type: "image/png", size: PNG.length, width: 4000, height: 3000 },
  });
  const file = `${path}/${id}/file`;
  const image = await gm.request(file);
  expect(image.headers.get("content-type")).toBe("image/png");
  expect(image.headers.get("x-content-type-options")).toBe("nosniff");
  expect(image.headers.get("cache-control")).toContain("private");
  expect(Buffer.from(await image.arrayBuffer())).toEqual(PNG);
  const thumb = await gm.request(`${path}/${id}/thumb`);
  expect(thumb.headers.get("content-type")).toBe("image/webp");

  expect((await ala.request(file)).status).toBe(404);
  await edit({ type: "share", id, shared: true });
  expect((await ala.request(file)).status).toBe(200);
  expect((await stranger.request(file)).status).toBe(404);
  expect((await app.request(`/api/${file}`)).status).toBe(401);

  expect(stored()).toEqual([id, `${id}.thumb`]);
  // The same upload again (its answer got lost) is not a second picture.
  expect((await upload(PNG, { id })).status).toBe(200);
  expect((await read(gm)).notes).toHaveLength(1);
});

test("files that are not pictures or PDFs, and other people's files, are refused", async () => {
  const { gm, ala, read, upload, stored } = await notesTable();
  const svg = Buffer.from("<svg onload='alert(1)'/>");
  expect((await upload(svg)).status).toBe(415);
  expect((await upload(Buffer.from("<html>"))).status).toBe(415);
  expect((await upload(PNG, {}, ala)).status).toBe(403);
  expect((await upload(PNG, { id: "../../../x" })).status).toBe(400);
  expect((await upload(PNG, { width: "-1" })).status).toBe(400);
  expect((await upload(Buffer.alloc(26 * 1024 * 1024, PNG))).status).toBe(413);
  expect(stored()).toEqual([]);

  expect((await upload(Buffer.from("%PDF-1.7 rules"))).status).toBe(200);
  const [pdf] = (await read(gm)).notes;
  expect([pdf.kind, pdf.file]).toEqual([
    "file",
    { type: "application/pdf", size: 14 },
  ]);
});

test("files go away with their note, with the note above it and with the campaign", async () => {
  const { gm, id, edit, add, upload, stored } = await notesTable();
  const city = await add("Miasto");
  await upload(PNG, { parentId: city });
  const { id: kept } = await upload();
  expect(stored()).toHaveLength(4);
  await edit({ type: "remove", id: city });
  expect(stored()).toEqual([kept, `${kept}.thumb`]);
  expect((await gm.request(`campaigns/${id}`, "DELETE")).status).toBe(204);
  expect(stored()).toEqual([]);
});

const MP4 = Buffer.from("\0\0\0\x20ftypisom0000 a short film", "latin1");

test("a video streams in as a bare body and is served in parts", async () => {
  const { app, gm, ala, path, read, edit, stored } = await notesTable();
  const put = (id: string, body: Uint8Array, user = gm, query = "") =>
    app.request(`/api/${path}/files/${id}?title=Film${query}`, {
      method: "PUT",
      headers: user.headers,
      body,
    });
  const folder = newNoteId();
  await edit({
    type: "add",
    id: folder,
    kind: "folder",
    title: "Filmy",
    text: "",
    parentId: null,
    beforeId: null,
  });
  const id = newNoteId();
  expect((await put(id, MP4, ala)).status).toBe(403);
  expect((await put(id, PNG)).status).toBe(415);
  expect((await put(id, Buffer.from("<html>"))).status).toBe(415);
  expect(stored()).toEqual([]);
  expect((await put(id, MP4, gm, `&parentId=${folder}`)).status).toBe(200);
  const { notes, usedBytes } = await read(gm);
  expect(notes.map((n) => [n.kind, n.title, n.parentId, n.file])).toEqual([
    ["folder", "Filmy", null, undefined],
    ["file", "Film", folder, { type: "video/mp4", size: MP4.length }],
  ]);
  expect(usedBytes).toBe(MP4.length);
  expect(stored()).toEqual([id]);

  const file = `${path}/${id}/file`;
  const ranged = (range: string) =>
    app.request(`/api/${file}`, { headers: { ...gm.headers, Range: range } });
  const part = await ranged("bytes=4-7");
  expect(part.status).toBe(206);
  expect(part.headers.get("content-range")).toBe(`bytes 4-7/${MP4.length}`);
  expect(await part.text()).toBe("ftyp");
  const whole = await gm.request(file);
  expect(whole.headers.get("accept-ranges")).toBe("bytes");
  expect(whole.headers.get("content-type")).toBe("video/mp4");
  const bad = await ranged("bytes=999-");
  expect(bad.status).toBe(416);
  expect((await ala.request(file)).status).toBe(404);
});

test("a duplicate copies the files and counts them toward the limit", async () => {
  const { gm, path, read, edit, add, upload, stored } = await notesTable();
  const city = await add("Miasto");
  const { id: map } = await upload(PNG, { parentId: city });
  const ids = { [city]: newNoteId(), [map]: newNoteId() };
  expect((await edit({ type: "duplicate", id: city, ids })).status).toBe(200);
  const { notes, usedBytes } = await read(gm);
  expect(notes.map((n) => n.title)).toEqual([
    "Miasto",
    "Miasto (kopia)",
    "Mapa",
    "Mapa",
  ]);
  expect(usedBytes).toBe(PNG.length * 2);
  expect(stored()).toHaveLength(4);
  const copy = await gm.request(`${path}/${ids[map]}/file`);
  expect(Buffer.from(await copy.arrayBuffer())).toEqual(PNG);
  // The same edit again changes nothing and copies nothing.
  expect((await edit({ type: "duplicate", id: city, ids })).status).toBe(200);
  expect(stored()).toHaveLength(4);
});

test("players are woken only by what they can see", async () => {
  const { app, gm, ala, id, edit, add } = await notesTable();
  const listen = async (headers: Record<string, string>) => {
    const response = await app.request(`/api/campaigns/${id}/events`, {
      headers,
    });
    const reader = response.body?.getReader();
    if (!reader) throw new Error("no stream");
    await reader.read();
    let events = 0;
    const read = (): Promise<void> =>
      reader.read().then(({ done }) => {
        if (done) return;
        events++;
        return read();
      });
    void read();
    return { count: () => events, stop: () => reader.cancel() };
  };
  const atGm = await listen(gm.headers);
  const atAla = await listen(ala.headers);
  const note = await add("Tajne");
  await Bun.sleep(20);
  expect([atGm.count(), atAla.count()]).toEqual([1, 0]);
  await edit({ type: "share", id: note, shared: true });
  await Bun.sleep(20);
  expect([atGm.count(), atAla.count()]).toEqual([2, 1]);
  await Promise.all([atGm.stop(), atAla.stop()]);
});

test("a map keeps its scale and drawing, and players get the drawing only with it", async () => {
  const { gm, ala, read, edit, upload } = await notesTable();
  const { id: map } = await upload();
  const drawing: Shape[] = [
    { id: "a1", kind: "arrow", tone: "danger", points: [10, 10, 400, 300] },
  ];
  const scale = { perPx: 0.05, unit: "km", perDay: 30 } as const;
  expect((await edit({ type: "map", id: map, map: scale })).status).toBe(200);
  expect((await edit({ type: "draw", id: map, drawing: drawing })).status).toBe(
    200,
  );
  const bad = { id: "b", kind: "text", tone: "info", points: [0, 0] };
  expect(
    (await edit({ type: "draw", id: map, drawing: [bad] } as never)).status,
  ).toBe(400);
  const atGm = (await read(gm)).notes[0];
  expect(atGm?.map).toEqual(scale);
  expect(atGm?.drawing).toEqual(drawing);

  await edit({ type: "share", id: map, shared: true, drawing: true });
  expect((await read(ala)).notes[0]?.drawing).toEqual(drawing);
  await edit({ type: "share", id: map, shared: true, drawing: false });
  const seen = (await read(ala)).notes[0];
  expect(seen?.drawing).toBeUndefined();
  expect(seen?.map).toEqual(scale);
  expect((await read(gm)).notes[0]?.drawing).toEqual(drawing);
});

test("a private handout reaches just the recipient, including thumbnails and ranges", async () => {
  const { app, gm, ala, olek, sali, edit, read, upload, path } =
    await notesTable();
  const { id } = await upload();
  const deliver = { type: "deliver", id, recipient: sali } as const;
  expect((await edit(deliver, olek)).status).toBe(403);
  expect(
    (await edit({ ...deliver, recipient: "character:999:unknown" })).status,
  ).toBe(404);
  expect((await edit(deliver)).status).toBe(200);
  expect((await read(gm)).notes[0]?.recipient).toBe(sali);
  expect((await read(ala)).notes[0]?.id).toBe(id);
  expect((await read(ala)).notes[0]).not.toHaveProperty("recipient");
  expect((await read(olek)).notes).toEqual([]);
  for (const variant of ["file", "thumb"]) {
    const url = `${path}/${id}/${variant}`;
    expect((await olek.request(url)).status).toBe(404);
    expect(
      (
        await app.request(`/api/${url}`, {
          headers: { ...olek.headers, Range: "bytes=0-2" },
        })
      ).status,
    ).toBe(404);
    expect((await ala.request(url)).status).toBe(200);
  }
  await edit({ type: "share", id, shared: true, drawing: false });
  expect((await read(olek)).notes).toEqual([]);
  await edit({ type: "share", id, shared: false });
  expect((await ala.request(`${path}/${id}/file`)).status).toBe(404);
  await edit({ type: "share", id, shared: true });
  expect((await read(olek)).notes[0]?.id).toBe(id);
});

test("a kept file is asked about again, and only who may still read it hears that it is unchanged", async () => {
  const { app, gm, ala, olek, sali, edit, upload, path } = await notesTable();
  const { id } = await upload();
  await edit({ type: "deliver", id, recipient: sali });
  const ask = (
    variant: string,
    headers: Record<string, string>,
    user: typeof gm = ala,
  ) =>
    app.request(`/api/${path}/${id}/${variant}`, {
      headers: { ...user.headers, ...headers },
    });

  const tags: string[] = [];
  for (const variant of ["file", "thumb"]) {
    const first = await ask(variant, {});
    expect(first.headers.get("cache-control")).toBe("private, no-cache");
    const etag = first.headers.get("etag") ?? "";
    tags.push(etag);
    // Before the range: the browser already has the whole file.
    const unchanged = { "If-None-Match": etag };
    for (const headers of [unchanged, { ...unchanged, Range: "bytes=0-2" }]) {
      const again = await ask(variant, headers);
      expect(again.status).toBe(304);
      expect(again.headers.get("etag")).toBe(etag);
      expect(again.headers.get("cache-control")).toBe("private, no-cache");
      expect(await again.text()).toBe("");
    }
    const listed = `"other", W/${etag}`;
    expect((await ask(variant, { "If-None-Match": listed })).status).toBe(304);
    const stale = await ask(variant, { "If-None-Match": '"other"' });
    expect(stale.status).toBe(200);
    expect((await ask(variant, { "If-None-Match": etag }, olek)).status).toBe(
      404,
    );
  }
  const [etag = "", thumbTag] = tags;
  expect(thumbTag).not.toBe(etag);

  const part = await ask("file", { Range: "bytes=0-2" });
  expect([part.status, part.headers.get("etag")]).toEqual([206, etag]);
  const bad = await ask("file", { Range: "bytes=999-" });
  expect([bad.status, bad.headers.get("etag")]).toEqual([416, etag]);

  await edit({ type: "share", id, shared: false });
  for (const variant of ["file", "thumb"])
    for (const tag of [...tags, "*"])
      expect((await ask(variant, { "If-None-Match": tag })).status).toBe(404);
});

test("a picture without a small version has the identity of the original", async () => {
  const { gm, id, filesDir, path, upload } = await notesTable();
  const picture = await upload();
  rmSync(join(filesDir, id, `${picture.id}.thumb`));
  const [file, thumb] = await Promise.all(
    ["file", "thumb"].map((variant) =>
      gm.request(`${path}/${picture.id}/${variant}`),
    ),
  );
  expect(Buffer.from(await thumb.arrayBuffer())).toEqual(PNG);
  expect(thumb.headers.get("etag")).toBe(file.headers.get("etag"));
});

test("old wiki links in notes become Markdown links when the API starts", async () => {
  const db = new Database(":memory:");
  db.run("CREATE TABLE campaigns (id TEXT PRIMARY KEY)");
  db.run("INSERT INTO campaigns VALUES ('c')");
  const note = (text: string): CampaignNote => ({
    id: "note-0001",
    parentId: null,
    kind: "note",
    title: "",
    text,
    sharedAt: null,
  });
  campaignNotesQueries(db).updateNotes("c", () => [
    note(
      "[[Pancerz|keyword:pancerz]], [[Ork|pathLevel:wojownik_x:3]] i [[nic]]",
    ),
  ]);
  const read = () => campaignNotesQueries(db).notes("c")[0]?.text;
  const linked =
    "[Pancerz](/wiki/wpis/keyword%3Apancerz), [Ork](/wiki/wpis/classPath%3Awojownik_x#poziom-3) i [[nic]]";
  expect(read()).toBe(linked);
  expect(read()).toBe(linked);
});
