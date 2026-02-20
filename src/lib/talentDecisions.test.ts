import { getTalentDecisionForTier } from "@/lib/talentDecisions";
import {
  applyTalentDecisionSelection,
  buildPendingTalentDecisions,
  replaceTalentDecisionRecord,
  rollbackTalentDecisionRecord,
} from "@/lib/talentDecisions";
import { createDefaultCharacter } from "@/types/character";
import { CLASS_ID } from "@/types/enums";
import type { PendingTalentDecision } from "@/types/talentProgression";
import { describe, expect, it } from "vitest";

const buildPendingDecision = (
  classId: string,
  tier: 5 | 10 | 15 | 20 | 25,
): PendingTalentDecision => {
  const definition = getTalentDecisionForTier(classId, tier);
  if (!definition) {
    throw new Error(`Missing talent definition for ${classId} tier ${tier}`);
  }
  return {
    decisionId: `${classId}::talent::${tier}`,
    classId,
    className: classId,
    tier,
    prompt: definition.prompt,
    chooseCount: 1,
    options: definition.options,
  };
};

describe("talentDecisions", () => {
  it("builds pending decisions up to level", () => {
    const character = {
      ...createDefaultCharacter(),
      classId: CLASS_ID.lotr,
      experience: { ...createDefaultCharacter().experience, level: 11 },
      pendingTalentDecisions: [],
      talentDecisionHistory: [],
    };

    const pending = buildPendingTalentDecisions(character, 0, 11);
    expect(pending.map((entry) => entry.tier)).toEqual([5, 10]);
  });

  it("applies lotr tier 5 grants and can replace with rollback", () => {
    const base = {
      ...createDefaultCharacter(),
      classId: CLASS_ID.lotr,
      talentDecisionHistory: [],
      pendingTalentDecisions: [buildPendingDecision(CLASS_ID.lotr, 5)],
    };
    const decision = base.pendingTalentDecisions[0];

    const applied = applyTalentDecisionSelection(
      base,
      decision,
      "dziedzictwo_zlodzieja",
    );

    expect(applied.skillChanceBonusesByKey.spostrzegawczosc).toBe(5);
    expect(applied.talentPointBonuses.freeBasicPu).toBe(4);
    expect(applied.talentDecisionHistory).toHaveLength(1);
    expect(
      applied.abilities.abilities.some(
        (entry) =>
          entry.abilityId === "class:talent:lotr:dziedzictwo_zlodzieja",
      ),
    ).toBe(true);

    const record = applied.talentDecisionHistory[0];
    const replaced = replaceTalentDecisionRecord(
      applied,
      decision,
      record,
      "treningi_sprawnosciowe",
    );

    expect(replaced.talentDecisionHistory).toHaveLength(1);
    expect(replaced.talentDecisionHistory[0]?.selectedOption.optionId).toBe(
      "treningi_sprawnosciowe",
    );
    expect(replaced.skillChanceBonusesByKey.spostrzegawczosc).toBeUndefined();
    expect(replaced.talentPointBonuses.freeBasicPu).toBe(0);
    expect(replaced.resources.maxHealthBonus).toBe(2);
    expect(replaced.resources.maxStaminaBonus).toBe(1);
    expect(replaced.skills.atletyka?.rank).toBe(1);
    expect(replaced.skills.akrobatyka?.rank).toBe(1);
  });

  it("applies and rolls back school circle unlock", () => {
    const base = {
      ...createDefaultCharacter(),
      classId: CLASS_ID.lotr,
      talentDecisionHistory: [],
      pendingTalentDecisions: [buildPendingDecision(CLASS_ID.lotr, 10)],
    };
    const decision = base.pendingTalentDecisions[0];

    const applied = applyTalentDecisionSelection(
      base,
      decision,
      "cichy_ale_zabojczy",
    );

    expect(applied.abilities.unlockedClassAbilityCircles.zabojstwo).toBe(3);
    expect(applied.abilities.unlockedClassAbilitySchools).toContain(
      "zabojstwo",
    );

    const record = applied.talentDecisionHistory[0];
    const rolledBack = rollbackTalentDecisionRecord(applied, record);

    expect(
      rolledBack.abilities.unlockedClassAbilityCircles.zabojstwo,
    ).toBeUndefined();
    expect(
      rolledBack.abilities.unlockedClassAbilitySchools.includes("zabojstwo"),
    ).toBe(false);
  });
});
