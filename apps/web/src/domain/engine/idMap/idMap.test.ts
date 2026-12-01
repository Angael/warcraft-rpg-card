import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import dalinar from "../../character/__fixtures__/v1-saves/dalinar.json";
import sali from "../../character/__fixtures__/v1-saves/sali.json";
import zhaara from "../../character/__fixtures__/v1-saves/zhaara.json";
import {
  type IdMapHandbookEntry,
  buildIdMap,
  renderGeneratedIdMap,
} from "./buildIdMap";
import { ALLOWED_ALIASES, UNMAPPED } from "./curated";
import { mapV1Id } from "./idMap";

const HANDBOOK_DIR = path.resolve(
  import.meta.dirname,
  "../../../../../../packages/handbook/data",
);

const loadHandbook = (): IdMapHandbookEntry[] =>
  readdirSync(HANDBOOK_DIR)
    .filter((file) => file.endsWith(".json"))
    .sort()
    .flatMap(
      (file) =>
        JSON.parse(readFileSync(path.join(HANDBOOK_DIR, file), "utf8"))
          .entries as IdMapHandbookEntry[],
    );

describe("v1 → handbook id map (#35)", () => {
  const handbookIds = new Set(loadHandbook().map((entry) => entry.id));
  const built = buildIdMap(loadHandbook());

  it("checked-in idMap.generated.json is up to date (vitest -u rewrites it)", async () => {
    await expect(renderGeneratedIdMap(built)).toMatchFileSnapshot(
      "./idMap.generated.json",
    );
  });

  it("explains every v1 id the matcher cannot resolve", () => {
    expect(built.unmatched.filter((entry) => !UNMAPPED[entry])).toEqual([]);
  });

  it("does not list mapped ids as unmapped", () => {
    const stale = Object.keys(UNMAPPED).filter(
      (entry) => !built.unmatched.includes(entry),
    );
    expect(stale).toEqual([]);
  });

  // Per category: a v1 talent option and its talent ability are meant to
  // share one handbook entry.
  it("maps two v1 ids of a category to one handbook id only when ALLOWED_ALIASES says so", () => {
    const byTarget = new Map<string, string[]>();
    for (const [category, entries] of Object.entries(built.map)) {
      for (const [v1Id, target] of Object.entries(entries)) {
        const key = `${category}:${target}`;
        byTarget.set(key, [...(byTarget.get(key) ?? []), v1Id]);
      }
    }
    const shared = [...byTarget].filter(([, v1Ids]) => v1Ids.length > 1);
    expect(
      shared.filter(
        ([key]) => !ALLOWED_ALIASES[key.slice(key.indexOf(":") + 1)],
      ),
    ).toEqual([]);
    expect(
      Object.keys(ALLOWED_ALIASES).filter(
        (target) => (byTarget.get(`abilities:${target}`)?.length ?? 0) < 2,
      ),
    ).toEqual([]);
  });

  it("points only at handbook entries that exist", () => {
    const missing = [
      ...Object.values(built.map).flatMap((entries) => Object.values(entries)),
      ...Object.values(built.pathOptions).flat(),
    ].filter((id) => !handbookIds.has(id));
    expect(missing).toEqual([]);
  });

  it("maps every ability, race, class and path in the real saves", () => {
    for (const character of [dalinar, sali, zhaara]) {
      expect(mapV1Id("races", character.raceId)).toBeDefined();
      expect(mapV1Id("classes", character.classId)).toBeDefined();
      expect(mapV1Id("classPaths", character.pathId)).toBeDefined();
      if (character.originId) {
        expect(mapV1Id("origins", character.originId)).toBeDefined();
      }
      const unmapped = character.abilities.abilities
        .map((ability) => ability.abilityId)
        .filter((id) => !mapV1Id("abilities", id));
      expect(unmapped).toEqual([]);
    }
  });
});
