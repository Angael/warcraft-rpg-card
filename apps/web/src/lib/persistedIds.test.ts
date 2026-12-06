/**
 * Why: freeze all persisted identifiers in one place so accidental renames fail tests.
 * Use in: save-compatibility checks for skill keys.
 * Keep out: runtime migration or UI-specific validation.
 */
import { SKILL_REFERENCES } from "@/lib/skillReferenceData";
import { describe, expect, it } from "vitest";

// Path and talent decision ids and v1 path/talent ability ids were frozen here until #35 PR B;
// saves now store handbook ids, and the v1 ids live on only in the frozen id map
// (domain/engine/idMap/idMap.generated.json), which its own test keeps unchanged.
const collectPersistedIds = () => {
  const skillKeys = SKILL_REFERENCES.map((skill) => skill.key).sort();
  return {
    instructions:
      "If this snapshot changed because you intentionally added new persisted IDs, review the diff and refresh it with: pnpm test:persisted-ids:update. If an existing ID/key changed, revert the rename instead of updating this snapshot.",
    counts: { skillKeys: skillKeys.length },
    skillKeys,
  };
};

describe("persisted identifiers", () => {
  it("match the approved save-compatible snapshot", () => {
    expect(collectPersistedIds()).toMatchInlineSnapshot(`
      {
        "counts": {
          "skillKeys": 31,
        },
        "instructions": "If this snapshot changed because you intentionally added new persisted IDs, review the diff and refresh it with: pnpm test:persisted-ids:update. If an existing ID/key changed, revert the rename instead of updating this snapshot.",
        "skillKeys": [
          "akrobatyka",
          "atletyka",
          "blefowanie",
          "jezdziectwo",
          "koncentracja",
          "kuglarstwo",
          "majsterkowanie",
          "mbb",
          "mbs",
          "mistycyzm",
          "odgrywanie",
          "otwieranie-zamkow",
          "parada",
          "pierwsza-pomoc",
          "plywanie",
          "przekonywanie",
          "przeszukiwanie",
          "rekodzielnictwo",
          "sm",
          "spostrzegawczosc",
          "sztuka-przetrwania",
          "sztuki-walki",
          "targowanie",
          "ukrycie",
          "unik",
          "wiedza-o-swiecie",
          "wyczucie-aury",
          "wytrzymalosc",
          "zastraszanie",
          "zbieranie-informacji",
          "zegluga",
        ],
      }
    `);
  });
});
