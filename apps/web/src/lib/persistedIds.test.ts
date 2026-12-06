/**
 * Why: freeze all persisted identifiers in one place so accidental renames fail tests.
 * Use in: save-compatibility checks for skill keys.
 * Keep out: runtime migration or UI-specific validation.
 */
import { v1SkillKeyFromHandbook } from "@/domain/save/v1/skillKeys";
import { SKILL_REFERENCES } from "@/lib/skillReferenceData";
import { describe, expect, it } from "vitest";

// Path and talent decision ids and v1 path/talent ability ids were frozen here until #35 PR B;
// saves now store handbook ids, and the v1 ids live on only in the frozen id map
// (domain/save/v1/idMap.generated.json), which its own test keeps unchanged.
const collectPersistedIds = () => {
  const skillKeys = SKILL_REFERENCES.map(({ id }) => id).sort((left, right) =>
    v1SkillKeyFromHandbook(left).localeCompare(v1SkillKeyFromHandbook(right)),
  );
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
          "skill:akrobatyka",
          "skill:atletyka",
          "skill:blefowanie",
          "skill:jezdziectwo",
          "skill:koncentracja",
          "skill:kuglarstwo",
          "skill:majsterkowanie",
          "skill:mistrzostwo_broni_bialej",
          "skill:mistrzostwo_broni_strzeleckiej",
          "skill:mistycyzm",
          "skill:odgrywanie_wystepy",
          "skill:otwieranie_zamkow",
          "skill:parada",
          "skill:pierwsza_pomoc_medycyna",
          "skill:plywanie",
          "skill:przekonywanie_dyplomacja",
          "skill:przeszukiwanie",
          "skill:rekodzielnictwo",
          "skill:sztuka_magiczna",
          "skill:spostrzegawczosc",
          "skill:sztuka_przetrwania",
          "skill:sztuki_walki",
          "skill:targowanie",
          "skill:ukrycie",
          "skill:unik",
          "skill:wiedza_o_swiecie",
          "skill:wyczucie_aury",
          "skill:wytrzymalosc",
          "skill:zastraszanie_przesluchiwanie",
          "skill:zbieranie_informacji",
          "skill:zegluga_nawigacja",
        ],
      }
    `);
  });
});
