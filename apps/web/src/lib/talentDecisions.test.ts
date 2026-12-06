import { refreshDerivedFields } from "@/domain/save/saveV2";
import { unlockedSchoolCirclesFromLedger } from "@/lib/grants/rollbackUtils";
import { getTalentDecisionForTier } from "@/lib/talentDecisions";
import {
  applyTalentDecisionSelection,
  buildPendingTalentDecisions,
  replaceTalentDecisionRecord,
  rollbackTalentDecisionRecord,
} from "@/lib/talentDecisions";
import type { Character } from "@/types/character";
import { createDefaultCharacter } from "@/types/character";
import { CLASS_ID } from "@/types/enums";
import type { PendingTalentDecision } from "@/types/talentProgression";
import { describe, expect, it } from "vitest";
const healthGain = (character: Character) =>
  character.resources.maxHealthBonus -
  refreshDerivedFields({ ...character, talentDecisionHistory: [] }).resources
    .maxHealthBonus;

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
    tier,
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
    // Łotr's class "+5 PU na wybrane umiejętności podstawowe" is a handbook
    // grant now (#35 audit), so the cached pool is 5 (class) + 4 (talent).
    expect(applied.talentPointBonuses.freeBasicPu).toBe(9);
    expect(applied.talentDecisionHistory).toHaveLength(1);
    expect(
      applied.abilities.abilities.some(
        (entry) => entry.abilityId === "talent:lotr:5:dziedzictwo_zlodzieja",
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
    expect(replaced.talentPointBonuses.freeBasicPu).toBe(5); // class only
    expect(healthGain(replaced)).toBe(2);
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

    expect(
      applied.abilities.unlockedClassAbilityCircles["abilitySchool:zabojstwo"],
    ).toBe(3);
    // Zabojstwo is a Łotr class book: derive() lists only books opened by grants.

    const record = applied.talentDecisionHistory[0];
    const rolledBack = rollbackTalentDecisionRecord(applied, record);

    expect(
      rolledBack.abilities.unlockedClassAbilityCircles[
        "abilitySchool:zabojstwo"
      ],
    ).toBeUndefined();
  });

  it("subtracts only rolled-back part of overlapping skill chance bonuses", () => {
    const base = createDefaultCharacter();

    const firstDecision: PendingTalentDecision = {
      decisionId: "synthetic-talent-1",
      classId: CLASS_ID.lotr,
      tier: 5,
      chooseCount: 1,
      options: [
        {
          optionId: "spostrzegawczosc-plus-5",
          title: "spostrzegawczosc-plus-5",
          description: "",
          isPassive: true,
          grants: {
            skillChanceBonuses: [{ skillKey: "spostrzegawczosc", amount: 5 }],
          },
        },
      ],
    };

    const secondDecision: PendingTalentDecision = {
      decisionId: "synthetic-talent-2",
      classId: CLASS_ID.lotr,
      tier: 10,
      chooseCount: 1,
      options: [
        {
          optionId: "spostrzegawczosc-plus-5",
          title: "spostrzegawczosc-plus-5",
          description: "",
          isPassive: true,
          grants: {
            skillChanceBonuses: [{ skillKey: "spostrzegawczosc", amount: 5 }],
          },
        },
      ],
    };

    const afterFirst = applyTalentDecisionSelection(
      base,
      firstDecision,
      "spostrzegawczosc-plus-5",
    );
    const afterSecond = applyTalentDecisionSelection(
      afterFirst,
      secondDecision,
      "spostrzegawczosc-plus-5",
    );
    // Synthetic options are not handbook data: only the in-session ledger
    // (undo bookkeeping) records them; derived chances come from the handbook.
    expect(
      Object.values(
        afterSecond.grantLedger.skillChanceBonusesByKey.spostrzegawczosc ?? {},
      ).reduce((total, amount) => total + amount, 0),
    ).toBe(10);

    const firstRecord = afterSecond.talentDecisionHistory.find(
      (entry) => entry.decisionId === "synthetic-talent-1",
    );
    if (!firstRecord) throw new Error("Expected synthetic-talent-1 record");

    const rolledBack = rollbackTalentDecisionRecord(afterSecond, firstRecord);
    expect(
      Object.values(
        rolledBack.grantLedger.skillChanceBonusesByKey.spostrzegawczosc ?? {},
      ).reduce((total, amount) => total + amount, 0),
    ).toBe(5);
  });

  it("keeps school unlock and max circle from remaining source after rollback", () => {
    const base = createDefaultCharacter();

    const firstDecision: PendingTalentDecision = {
      decisionId: "synthetic-circle-1",
      classId: CLASS_ID.lotr,
      tier: 5,
      chooseCount: 1,
      options: [
        {
          optionId: "unlock-zabojstwo-2",
          title: "unlock-zabojstwo-2",
          description: "",
          isPassive: true,
          grants: {
            abilitySchoolUnlocks: ["zabojstwo"],
            abilitySchoolCircleUnlocks: [{ schoolId: "zabojstwo", circle: 2 }],
          },
        },
      ],
    };

    const secondDecision: PendingTalentDecision = {
      decisionId: "synthetic-circle-2",
      classId: CLASS_ID.lotr,
      tier: 10,
      chooseCount: 1,
      options: [
        {
          optionId: "unlock-zabojstwo-3",
          title: "unlock-zabojstwo-3",
          description: "",
          isPassive: true,
          grants: {
            abilitySchoolUnlocks: ["zabojstwo"],
            abilitySchoolCircleUnlocks: [{ schoolId: "zabojstwo", circle: 3 }],
          },
        },
      ],
    };

    const afterFirst = applyTalentDecisionSelection(
      base,
      firstDecision,
      "unlock-zabojstwo-2",
    );
    const afterSecond = applyTalentDecisionSelection(
      afterFirst,
      secondDecision,
      "unlock-zabojstwo-3",
    );
    // Zabojstwo is a Łotr class book: derive() lists only books opened by grants.
    expect(
      unlockedSchoolCirclesFromLedger(afterSecond.grantLedger).zabojstwo,
    ).toBe(3);

    const secondRecord = afterSecond.talentDecisionHistory.find(
      (entry) => entry.decisionId === "synthetic-circle-2",
    );
    if (!secondRecord) throw new Error("Expected synthetic-circle-2 record");

    const rolledBackSecond = rollbackTalentDecisionRecord(
      afterSecond,
      secondRecord,
    );
    // Zabojstwo is a Łotr class book: derive() lists only books opened by grants.
    expect(
      unlockedSchoolCirclesFromLedger(rolledBackSecond.grantLedger).zabojstwo,
    ).toBe(2);
  });
});
