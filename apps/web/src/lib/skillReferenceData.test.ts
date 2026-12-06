import { describe, expect, it } from "vitest";
/**
 * Why: check the handbook skill bonuses and the cumulative references used by the sheet.
 * Use in: the web test suite.
 */
import { loadContent } from "../../../../packages/handbook/scripts/load-content.ts";
import {
  SKILL_REFERENCES,
  getUnlockedSkillEffects,
} from "./skillReferenceData";

describe("handbook skill references", () => {
  it("records the incremental bonus stated at each rank", () => {
    for (const skill of loadContent().entries) {
      if (skill.kind !== "skill") continue;
      for (const rank of skill.ranks ?? []) {
        const match = rank.text.match(/^\+\s*(\d+(?:[.,]\d+)?)\s+szansy\b/u);
        if (!match) continue;
        expect(rank.bonus, `${skill.id}, rank ${rank.rank}`).toBe(
          Number(match[1].replace(",", ".")),
        );
      }
    }
  });

  it("provides 31 skills with non-decreasing cumulative bonuses", () => {
    expect(SKILL_REFERENCES).toHaveLength(31);
    for (const skill of SKILL_REFERENCES) {
      expect(skill.bonusByRank[0], skill.id).toBe(0);
      for (const [index, bonus] of skill.bonusByRank.entries()) {
        expect(bonus, skill.id).toBeGreaterThanOrEqual(
          skill.bonusByRank[index - 1] ?? 0,
        );
      }
    }
  });

  it("leaves purchase terms out of unlocked effects", () => {
    const effects = SKILL_REFERENCES.flatMap((skill) =>
      getUnlockedSkillEffects(skill, 5),
    );
    expect(effects.length).toBeGreaterThan(0);
    expect(effects.filter((text) => /WYMAGANY POZIOM/u.test(text))).toEqual([]);
  });
});
