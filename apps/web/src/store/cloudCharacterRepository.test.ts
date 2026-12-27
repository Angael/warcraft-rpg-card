/** Tests the cloud repository boundary for identity normalization and save transport. */
import { gunzipSync } from "node:zlib";
import { afterEach, expect, it, vi } from "vitest";
import {
  createCharacter,
  fetchAllCharactersAsAdmin,
  fetchCharactersForUser,
  saveCharacter,
  uniqueSlug,
  useCloudCharacterListStore,
} from "./cloudCharacterRepository";

afterEach(() => {
  vi.unstubAllGlobals();
  useCloudCharacterListStore.getState().clearCharacters();
});

it("returns handbook identities in both cloud lists even for an older save", async () => {
  const saved = {
    slug: "old-character",
    name: "Old character",
    savedAt: "2026-01-01T12:00:00Z",
    raceId: "ludzie",
    classId: "wojownik",
  };
  const expected = {
    ...saved,
    raceId: "race:ludzie",
    classId: "class:wojownik",
  };
  const owner = { id: "player", name: null, email: "player@example.test" };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) =>
      Response.json(
        url === "/api/admin/characters" ? [{ ...saved, owner }] : [saved],
      ),
    ),
  );

  expect(await fetchCharactersForUser(owner.id)).toEqual([expected]);
  expect(useCloudCharacterListStore.getState().characters).toEqual([expected]);
  expect(await fetchAllCharactersAsAdmin()).toEqual([{ ...expected, owner }]);
});

it("a new character's slug comes from its name and skips every slug that is taken", async () => {
  expect(uniqueSlug("sali", [])).toBe("sali");
  expect(uniqueSlug("sali", ["sali", "sali_2"])).toBe("sali_3");
  // `sali` is in the cached list, `sali_2` only on the server (412): never overwritten.
  const tried: string[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: RequestInit) => {
      tried.push(url);
      expect(new Headers(init.headers).get("If-None-Match")).toBe("*");
      return new Response(null, {
        status: url.endsWith("/sali_2") ? 412 : 204,
      });
    }),
  );
  expect(await createCharacter("Sali", {}, ["sali"])).toEqual({
    result: "saved",
    slug: "sali_3",
  });
  expect(tried).toEqual(["/api/characters/sali_2", "/api/characters/sali_3"]);
});

it("uploads gzipped JSON and supports clients without CompressionStream", async () => {
  const fetch = vi.fn(
    async (_url: string, _init: RequestInit) =>
      new Response(null, { status: 204 }),
  );
  vi.stubGlobal("fetch", fetch);
  const envelope = { character: { name: "Żółw" } };
  expect(await saveCharacter("test", envelope)).toBe("saved");
  const request = fetch.mock.calls[0][1];
  expect(new Headers(request.headers).get("Content-Encoding")).toBe("gzip");
  expect(
    new TextDecoder().decode(
      gunzipSync(new Uint8Array(request.body as ArrayBuffer)),
    ),
  ).toBe(JSON.stringify(envelope));
  vi.stubGlobal("CompressionStream", undefined);
  expect(await saveCharacter("test", envelope)).toBe("saved");
  expect(fetch.mock.calls[1][1].body).toBe(JSON.stringify(envelope));
});

it("keeps a cached list on failure and clears the error after retry", async () => {
  const store = useCloudCharacterListStore;
  const saved = { slug: "sali", name: "Sali", savedAt: "2026-01-01" };
  store.getState().setCharacters([saved], "1");
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  try {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(new Response(null, { status: 503 }))
        .mockResolvedValueOnce(Response.json([])),
    );
    await fetchCharactersForUser("1");
    expect(store.getState()).toMatchObject({
      failedFor: "1",
      characters: [saved],
    });
    await fetchCharactersForUser("1");
    expect(store.getState()).toMatchObject({ failedFor: null, characters: [] });
  } finally {
    log.mockRestore();
  }
});
