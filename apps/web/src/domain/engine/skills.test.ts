import { inputsFromV1Character } from "@/domain/save/v1/engineInputs";
import { getMinGrantedSkillRank } from "@/domain/save/v1/grantLedgerRanks";
import { parseV1Character } from "@/domain/save/v1/persistence";
import { v1SkillKeyFromHandbook } from "@/domain/save/v1/skillKeys";
import {
  calculateSkillChance,
  getCharacteristicTotal,
} from "@/lib/calculations";
import {
  SKILL_REFERENCES,
  getSkillBonusForRank,
  getSkillRankByKey,
} from "@/lib/skillReferenceData";
import { describe, expect, it } from "vitest";
import dalinar from "../character/__fixtures__/v1-saves/dalinar.json";
import sali from "../character/__fixtures__/v1-saves/sali.json";
import zhaara from "../character/__fixtures__/v1-saves/zhaara.json";
import { derive } from "./derive";
import type { EngineModifier } from "./inputs";
import { type SkillsInputs, deriveSkills, levelsForRank } from "./skills";

const STAT = 40;

const skillsInputs = (overrides: Partial<SkillsInputs> = {}): SkillsInputs => ({
  grants: {},
  increases: {},
  chanceGrants: {},
  boughtLevels: {},
  modifiers: [],
  level: 20,
  characteristicTotal: () => STAT,
  ...overrides,
});

const rankModifier = (
  skillKey: string,
  amount: number,
  temporary: boolean,
): EngineModifier => ({
  id: `test:${skillKey}`,
  target: { kind: "skill", skillKey, aspect: "rank" },
  amount,
  source: "gm",
  label: "Test",
  temporary,
  freeFromGm: true,
});

const load = (save: unknown) => {
  const character = parseV1Character(save);
  if (!character) throw new Error("fixture failed to load");
  return character;
};

describe("deriveSkills (#35 skills slice)", () => {
  it("follows a grant change", () => {
    const one = deriveSkills(
      skillsInputs({
        grants: { "skill:parada": [{ sourceId: "a", amount: 1 }] },
      }),
    )["skill:parada"];
    const two = deriveSkills(
      skillsInputs({
        grants: {
          "skill:parada": [
            { sourceId: "a", amount: 1 },
            { sourceId: "b", amount: 2 },
          ],
        },
      }),
    )["skill:parada"];
    expect(one.rank).toBe(1);
    expect(two.rank).toBe(2);
    expect(two.grantedBy.map((part) => part.sourceId)).toEqual(["a", "b"]);
  });

  it("uses the handbook chance formula (battle 10 + 1/2 stat, others 15 + 1/2 stat)", () => {
    const skills = deriveSkills(skillsInputs());
    expect(skills["skill:parada"].chances).toEqual([10 + STAT / 2]);
    expect(skills["skill:atletyka"].chances).toEqual([15 + STAT / 2]);
  });

  it("refunds a level bought before a grant covers it", () => {
    const before = deriveSkills(
      skillsInputs({ boughtLevels: { "skill:parada": [1, 2] } }),
    )["skill:parada"];
    expect(before.rank).toBe(2);
    expect(before.puSpent).toBe(1 + 2);
    expect(before.nextLevelCost).toBe(3);

    const granted = deriveSkills(
      skillsInputs({
        boughtLevels: { "skill:parada": [1, 2] },
        grants: { "skill:parada": [{ sourceId: "talent", amount: 1 }] },
      }),
    )["skill:parada"];
    expect(granted.rank).toBe(2);
    expect(granted.refunds).toEqual([{ level: 1, pu: 1, reason: "covered" }]);
    expect(granted.puSpent).toBe(2);
  });

  it("refunds bought levels stranded when a grant is removed, and restores them with the grant", () => {
    const withGrant = deriveSkills(
      skillsInputs({
        boughtLevels: { "skill:parada": [3] },
        grants: { "skill:parada": [{ sourceId: "path", amount: 2 }] },
      }),
    )["skill:parada"];
    expect(withGrant.rank).toBe(3);
    const withoutGrant = deriveSkills(
      skillsInputs({ boughtLevels: { "skill:parada": [3] } }),
    )["skill:parada"];
    expect(withGrant.puSpent).toBe(3);
    expect(withGrant.refunds).toEqual([]);
    // Level 3 alone has no levels 1-2 under it: it stays stored but is refunded.
    expect(withoutGrant.rank).toBe(0);
    expect(withoutGrant.boughtLevels).toEqual([]);
    expect(withoutGrant.puSpent).toBe(0);
    expect(withoutGrant.refunds).toEqual([
      { level: 3, pu: 3, reason: "stranded" },
    ]);
    expect(withoutGrant.nextLevelCost).toBe(1);
  });

  it("refunds a bought level above a gap", () => {
    const skill = deriveSkills(
      skillsInputs({ boughtLevels: { "skill:parada": [1, 3] } }),
    )["skill:parada"];
    expect(skill.rank).toBe(1);
    expect(skill.puSpent).toBe(1);
    expect(skill.refunds).toEqual([{ level: 3, pu: 3, reason: "stranded" }]);
  });

  it("stops pricing the next level at the character-level purchase cap", () => {
    const low = deriveSkills(
      skillsInputs({
        level: 1,
        boughtLevels: { "skill:parada": [1, 2], "skill:atletyka": [1, 2] },
      }),
    );
    expect(low["skill:parada"].purchaseCap).toBe(2);
    expect(low["skill:parada"].nextLevelCost).toBeNull();
    expect(low["skill:atletyka"].nextLevelCost).toBeNull();
    const high = deriveSkills(
      skillsInputs({
        level: 8,
        boughtLevels: { "skill:parada": [1, 2] },
      }),
    )["skill:parada"];
    expect(high.nextLevelCost).toBe(3);
  });

  it("fills free levels from a rank increase above grants and purchases, without refunds", () => {
    const increase = { "skill:atletyka": [{ sourceId: "talent", amount: 1 }] };
    const bought = deriveSkills(
      skillsInputs({
        level: 1,
        boughtLevels: { "skill:atletyka": [1, 2] },
        increases: increase,
      }),
    )["skill:atletyka"];
    // Past the level-1 purchase cap (2), and the bought levels keep their PU.
    expect(bought.purchaseCap).toBe(2);
    expect(bought.rank).toBe(3);
    expect(bought.freeLevels).toEqual([3]);
    expect(bought.boughtLevels).toEqual([1, 2]);
    expect(bought.refunds).toEqual([]);
    expect(bought.nextLevelCost).toBeNull();

    const aboveGrant = deriveSkills(
      skillsInputs({
        grants: { "skill:atletyka": [{ sourceId: "class", amount: 2 }] },
        increases: increase,
      }),
    )["skill:atletyka"];
    expect(aboveGrant.grantedRank).toBe(2);
    expect(aboveGrant.freeLevels).toEqual([3]);
    expect(aboveGrant.rank).toBe(3);
    expect(aboveGrant.grantedIncreases).toEqual(increase["skill:atletyka"]);
  });

  it("lets a free level fill a gap, and strands the level above when it goes", () => {
    const inputs = {
      boughtLevels: { "skill:atletyka": [1, 2, 4] },
      increases: { "skill:atletyka": [{ sourceId: "path", amount: 1 }] },
    };
    const withIncrease = deriveSkills(skillsInputs(inputs))["skill:atletyka"];
    expect(withIncrease.freeLevels).toEqual([3]);
    expect(withIncrease.rank).toBe(4);
    expect(withIncrease.refunds).toEqual([]);
    const without = deriveSkills(skillsInputs({ ...inputs, increases: {} }))[
      "skill:atletyka"
    ];
    expect(without.rank).toBe(2);
    expect(without.refunds).toEqual([{ level: 4, pu: 1, reason: "stranded" }]);
  });

  it("adds increases up, stopping at the skill's maximum", () => {
    const skill = deriveSkills(
      skillsInputs({
        grants: { "skill:parada": [{ sourceId: "class", amount: 2 }] },
        increases: {
          "skill:parada": [
            { sourceId: "a", amount: 1 },
            { sourceId: "b", amount: 1 },
          ],
        },
      }),
    )["skill:parada"];
    expect(skill.freeLevels).toEqual([3]);
    expect(skill.rank).toBe(3);
  });

  it("prices the lowest unbought level, so a free level stays on top", () => {
    const parada = (bought: number[]) =>
      deriveSkills(
        skillsInputs({
          boughtLevels: { "skill:parada": bought },
          increases: { "skill:parada": [{ sourceId: "race", amount: 1 }] },
        }),
      )["skill:parada"];
    expect(parada([])).toMatchObject({
      freeRank: 1,
      freeLevels: [1],
      nextLevelCost: 1,
      rankCap: 3,
    });
    expect(parada([1])).toMatchObject({
      rank: 2,
      freeLevels: [2],
      nextLevelCost: 2,
    });
    // At the maximum, buying adds nothing.
    expect(parada([1, 2]).nextLevelCost).toBeNull();
  });

  it("turns a typed rank into bought levels within what grants and the cap allow", () => {
    const atletyka = (bought: number[]) =>
      deriveSkills(
        skillsInputs({
          level: 1,
          boughtLevels: { "skill:atletyka": bought },
          increases: { "skill:atletyka": [{ sourceId: "talent", amount: 1 }] },
        }),
      )["skill:atletyka"];
    const fresh = atletyka([]);
    // Level 1 buys up to 2; the free level sits on top, past the cap.
    expect(fresh.rankCap).toBe(3);
    expect(levelsForRank(fresh, 5, 5)).toEqual({
      boughtLevels: [1, 2],
      baseRank: 3,
    });
    expect(levelsForRank(fresh, 5, 2)).toEqual({
      boughtLevels: [1],
      baseRank: 2,
    });
    // Never below the free rank; selling removes the highest bought level.
    expect(levelsForRank(atletyka([1, 2]), 5, 0)).toEqual({
      boughtLevels: [],
      baseRank: 1,
    });
  });

  it("keeps covered and stranded levels stored when buying or selling", () => {
    const skill = deriveSkills(
      skillsInputs({
        grants: { "skill:atletyka": [{ sourceId: "class", amount: 2 }] },
        boughtLevels: { "skill:atletyka": [1, 3, 5] },
      }),
    )["skill:atletyka"];
    expect(skill.refunds.map((refund) => refund.level)).toEqual([1, 5]);
    // Buying 4 fills the gap, so the stranded 5 counts again.
    expect(levelsForRank(skill, 5, 5)).toEqual({
      boughtLevels: [1, 3, 4, 5],
      baseRank: 5,
    });
    expect(levelsForRank(skill, 5, 2)).toEqual({
      boughtLevels: [1, 5],
      baseRank: 2,
    });
  });

  it("adds a temporary rank bonus on top, without changing the PU price", () => {
    const skill = deriveSkills(
      skillsInputs({
        grants: { "skill:parada": [{ sourceId: "race", amount: 1 }] },
        modifiers: [rankModifier("skill:parada", 1, true)],
      }),
    )["skill:parada"];
    expect(skill.baseRank).toBe(1);
    expect(skill.rank).toBe(2);
    expect(skill.rankModifiers.parts).toEqual([
      { sourceId: "modifier:test:skill:parada", amount: 1 },
    ]);
    expect(skill.nextLevelCost).toBe(2);
  });
});

describe("skills inside derive (#35 skills slice)", () => {
  it("raises max stamina at Athletics rank 5", () => {
    const { inputs } = inputsFromV1Character(load(dalinar));
    const without = { ...inputs, boughtSkillLevels: {} };
    const rank5 = {
      ...inputs,
      boughtSkillLevels: { "skill:atletyka": [1, 2, 3, 4, 5] },
    };
    expect(derive(without).skills["skill:atletyka"].rank).toBeLessThan(5);
    expect(derive(rank5).skills["skill:atletyka"].rank).toBe(5);
    expect(derive(rank5).resources.stamina.max).toBe(
      derive(without).resources.stamina.max + 1,
    );
  });

  it("reads Sali's hand-edited max energy as a modifier", () => {
    const { inputs } = inputsFromV1Character(load(sali));
    expect(inputs.modifiers).toContainEqual(
      expect.objectContaining({
        target: { kind: "resourceMax", resource: "energy" },
        amount: 1,
      }),
    );
  });

  // Same values the golden test (v1Saves.golden.test.ts) snapshots.
  for (const [name, save] of Object.entries({ dalinar, sali, zhaara })) {
    it(`derives ${name}'s skills like the golden snapshot`, () => {
      const character = load(save);
      const derived = derive(inputsFromV1Character(character).inputs);
      for (const reference of SKILL_REFERENCES) {
        const v1Key = v1SkillKeyFromHandbook(reference.id);
        const rank = Math.max(
          getSkillRankByKey(character.skills, v1Key),
          getMinGrantedSkillRank(character.grantLedger, v1Key),
        );
        const bonus =
          getSkillBonusForRank(reference, rank) +
          (character.skillChanceBonusesByKey[v1Key] ?? 0);
        const skill = derived.skills[reference.id];
        expect([reference.id, skill.rank, skill.bonus, skill.chances]).toEqual([
          reference.id,
          rank,
          bonus,
          reference.characteristics.map((stat) =>
            calculateSkillChance(
              getCharacteristicTotal(character.characteristics, stat),
              reference.category === "battle",
              bonus,
            ),
          ),
        ]);
      }
    });
  }

  it("adds resource-maximum modifiers to the maximum, not only the breakdown", () => {
    const { inputs } = inputsFromV1Character(load(sali));
    const before = derive(inputs).resources.preparationPoints.max;
    const after = derive({
      ...inputs,
      modifiers: [
        ...inputs.modifiers,
        {
          id: "test:prep",
          target: { kind: "resourceMax", resource: "preparationPoints" },
          amount: 5,
          source: "gm",
          label: "Test",
          temporary: false,
          freeFromGm: true,
        },
      ],
    }).resources.preparationPoints.max;
    expect(after).toBe(before + 5);
  });
});
