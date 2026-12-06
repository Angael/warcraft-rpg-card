import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import FROZEN from "@/domain/save/v1/idMap.generated.json";
import SKILL_KEYS from "@/domain/save/v1/skillKeys.json";
import { SKILL_REFERENCES } from "@/lib/skillReferenceData";
import { describe, expect, it } from "vitest";
import dalinar from "../../character/__fixtures__/v1-saves/dalinar.json";
import sali from "../../character/__fixtures__/v1-saves/sali.json";
import zhaara from "../../character/__fixtures__/v1-saves/zhaara.json";
import {
  ALLOWED_ALIASES,
  CURATED,
  CURATED_PATH_OPTIONS,
  UNMAPPED,
} from "./curated";
import { type IdMapCategory, mapV1Id } from "./idMap";

const { $comment: _comment, pathOptions, unmatched, ...mappings } = FROZEN;

const HANDBOOK_DIR = path.resolve(
  import.meta.dirname,
  "../../../../../../packages/handbook/data",
);

const loadHandbook = (): { id: string }[] =>
  readdirSync(HANDBOOK_DIR)
    .filter((file) => file.endsWith(".json"))
    .sort()
    .flatMap(
      (file) =>
        JSON.parse(readFileSync(path.join(HANDBOOK_DIR, file), "utf8"))
          .entries as { id: string }[],
    );

describe("v1 → handbook id map (#35)", () => {
  const handbookIds = new Set(loadHandbook().map((entry) => entry.id));

  it("includes the curated mappings", () => {
    for (const [category, entries] of Object.entries(CURATED)) {
      for (const [id, target] of Object.entries(entries)) {
        expect(mapV1Id(category as IdMapCategory, id)).toBe(target);
      }
    }
    expect(pathOptions).toMatchObject(CURATED_PATH_OPTIONS);
  });

  it("documents every unmapped ID and keeps it out of the mappings", () => {
    expect([...unmatched].sort()).toEqual(Object.keys(UNMAPPED).sort());
    for (const entry of unmatched) {
      const separator = entry.indexOf(":");
      const category = entry.slice(0, separator) as IdMapCategory;
      expect(mapV1Id(category, entry.slice(separator + 1))).toBeUndefined();
    }
  });

  it("maps every sheet skill", () => {
    expect(SKILL_KEYS).toEqual(FROZEN.skills);
    expect(new Set(SKILL_REFERENCES.map(({ id }) => id))).toEqual(
      new Set(Object.values(SKILL_KEYS)),
    );
  });

  // Per category: a v1 talent option and its talent ability are meant to
  // share one handbook entry.
  it("maps two v1 ids of a category to one handbook id only when ALLOWED_ALIASES says so", () => {
    const byTarget = new Map<string, string[]>();
    for (const [category, entries] of Object.entries(mappings)) {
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
      ...Object.values(mappings).flatMap((entries) => Object.values(entries)),
      ...Object.values(pathOptions).flat(),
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
