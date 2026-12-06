/** Verifies identity normalization where cloud save metadata enters the app. */
import { afterEach, expect, it, vi } from "vitest";
import {
  fetchAllCharactersAsAdmin,
  fetchCharactersForUser,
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
