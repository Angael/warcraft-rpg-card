import { SCHOOL_OREZ } from "@/data/abilities/classes/schools/orez";
import { SCHOOL_PRAWA_MIKSTUR } from "@/data/abilities/classes/schools/prawa_mikstur";
import { SCHOOL_ZABOJSTWO } from "@/data/abilities/classes/schools/zabojstwo";
import { LOTR_TALENT_ABILITIES } from "@/data/abilities/classes/talents/lotr";
import { PATH_TRUCICIEL_ABILITIES } from "@/data/abilities/paths/lotr/truciciel";
import { PATH_GLADIATOR_ABILITIES } from "@/data/abilities/paths/wojownik/gladiator";
import { mapV1Id } from "@/domain/engine/idMap/idMap";
import { refreshDerivedFields } from "@/domain/save/saveV2";
import { resolveAbility } from "@/lib/abilityCatalog";
import { getClassAbilityBook } from "@/lib/classAbilityBook";
import { unlockedSchoolsFromLedger } from "@/lib/grants/rollbackUtils";
import { calculatePuPools } from "@/lib/puSpending";
import {
  applyTalentDecisionSelection,
  getTalentDecisionForTier,
} from "@/lib/talentDecisions";
import type { Character } from "@/types/character";
import { createDefaultCharacter } from "@/types/character";
import type { PendingPathDecision } from "@/types/classProgression";
import type { Characteristic } from "@/types/enums";
import { ABILITY_SCHOOL_ID, CLASS_PATH_ID } from "@/types/enums";
import { CLASS_ID } from "@/types/enums";
import { describe, expect, it } from "vitest";
import {
  applyPathDecisionSelection,
  buildPathDecisionId,
  buildPathDecisionSourceId,
  getClassPathDefinition,
  getPathDecisionForLevel,
  prunePathDecisionsAboveLevel,
  replacePathDecisionRecord,
  rollbackPathDecisionRecord,
} from "./classPathDecisions";
import { getSkillReferenceByName } from "./skillReferenceData";

// Synthetic decisions are not handbook data, so derive() ignores them; these
// cases check the in-session ledger (undo bookkeeping) that records them.
const ledgerStat = (character: Character, stat: Characteristic) =>
  Object.values(character.grantLedger.statBonuses[stat] ?? {}).reduce(
    (total, amount) => total + amount,
    0,
  );
const ledgerHealth = (character: Character) =>
  Object.values(character.grantLedger.resourceMaxBonuses.health ?? {}).reduce(
    (total, amount) => total + amount,
    0,
  );
const ledgerAbilities = (character: Character) =>
  Object.entries(character.grantLedger.abilityOwnershipById).map(
    ([abilityId, ownership]) => ({
      abilityId,
      grantedBySourceIds: ownership.grantedBySourceIds,
    }),
  );

// Derived values (#35): a decision's effect is what it adds over the same
// character without any path or talent decision (race and class grants).
const withoutDecisions = (character: Character) =>
  refreshDerivedFields({
    ...character,
    pathDecisionHistory: [],
    talentDecisionHistory: [],
  });
const gain = (character: Character, stat: Characteristic) =>
  character.characteristics[stat].bonus -
  withoutDecisions(character).characteristics[stat].bonus;
const healthGain = (character: Character) =>
  character.resources.maxHealthBonus -
  withoutDecisions(character).resources.maxHealthBonus;

const createDecision = (
  classId: string,
  pathId: string,
  level: number,
): PendingPathDecision => {
  const pathDefinition = getClassPathDefinition(classId, pathId);
  const levelDecision = getPathDecisionForLevel(classId, pathId, level);
  if (!pathDefinition || !levelDecision) {
    throw new Error(
      `Missing decision for ${classId}/${pathId} at level ${level}`,
    );
  }

  return {
    decisionId: buildPathDecisionId(pathDefinition.pathId, level),
    pathId: pathDefinition.pathId,
    classId: classId as PendingPathDecision["classId"],
    level,
    chooseCount: levelDecision.chooseCount,
    options: levelDecision.options,
  };
};

describe("classPathDecisions", () => {
  const trucicielL21Base = (): Character => ({
    ...createDefaultCharacter(),
    classId: CLASS_ID.lotr,
    pathId: CLASS_PATH_ID.lotr_truciciel,
    experience: { ...createDefaultCharacter().experience, level: 21 },
  });
  const konsumentId = LOTR_TALENT_ABILITIES.czesty_konsument.id;
  const pickKonsument = (character: Character) =>
    applyPathDecisionSelection(
      character,
      createDecision(CLASS_ID.lotr, CLASS_PATH_ID.lotr_truciciel, 21),
      ["truciciel-niesamowity-konsument"],
    );

  it("Truciciel L21 Niesamowity Konsument grants Częsty Konsument when not owned", () => {
    const updated = pickKonsument(trucicielL21Base());
    const ids = updated.abilities.abilities.map((entry) => entry.abilityId);
    // The sheet lists handbook ids (save v3).
    expect(ids).toContain(mapV1Id("abilities", konsumentId));
    expect(ids).toContain(
      mapV1Id("abilities", PATH_TRUCICIEL_ABILITIES.niesamowity_konsument.id),
    );
    expect(calculatePuPools(updated).general.total).toBe(
      calculatePuPools(trucicielL21Base()).general.total,
    );
  });

  it("Truciciel L21 Niesamowity Konsument gives +2 PU when talent already owned, and rolls back", () => {
    const base = trucicielL21Base();
    const withTalent = applyTalentDecisionSelection(
      base,
      {
        decisionId: `${CLASS_ID.lotr}::talent::5`,
        classId: CLASS_ID.lotr,
        tier: 5,
        chooseCount: 1,
        options: getTalentDecisionForTier(CLASS_ID.lotr, 5)?.options ?? [],
      },
      "czesty_konsument",
    );
    expect(
      withTalent.grantLedger.abilityOwnershipById[konsumentId],
    ).toBeTruthy();
    const updated = pickKonsument(withTalent);
    expect(calculatePuPools(updated).general.total).toBe(
      calculatePuPools(withTalent).general.total + 2,
    );
    expect(calculatePuPools(updated).basic.total).toBe(
      calculatePuPools(withTalent).basic.total,
    );
    // The in-session v1 ledger (undo bookkeeping, removed in PR C) no longer
    // sees owned abilities (the list holds handbook ids since save v3); the
    // engine decides ability-or-PU, checked above.

    const record = updated.pathDecisionHistory.at(-1);
    if (!record) throw new Error("missing record");
    const rolledBack = rollbackPathDecisionRecord(updated, record);
    expect(calculatePuPools(rolledBack).general.total).toBe(
      calculatePuPools(withTalent).general.total,
    );
    expect(
      rolledBack.grantLedger.abilityOwnershipById[konsumentId],
    ).toBeTruthy();
  });

  it("applies selector-based and direct bonuses for Gladiator level 11", () => {
    const base = {
      ...createDefaultCharacter(),
      classId: CLASS_ID.wojownik,
      pathId: CLASS_PATH_ID.wojownik_gladiator,
      experience: {
        ...createDefaultCharacter().experience,
        level: 11,
      },
    };

    const decision = createDecision(
      CLASS_ID.wojownik,
      CLASS_PATH_ID.wojownik_gladiator,
      11,
    );
    const updated = applyPathDecisionSelection(
      base,
      decision,
      ["plus2-cecha", "plus4-cha"],
      {
        "plus2-cecha": { selectedCharacteristic: "STR" },
      },
    );

    expect(gain(updated, "STR")).toBe(2);
    expect(gain(updated, "CHA")).toBe(4);
    expect(updated.pathDecisionHistory).toHaveLength(1);
    expect(
      updated.pathDecisionHistory[0]?.selectedOptions[0]?.selectedParameters,
    ).toEqual({ selectedCharacteristic: "STR" });
  });

  it("replaces decision and correctly rolls back previous effects", () => {
    const base = {
      ...createDefaultCharacter(),
      classId: CLASS_ID.wojownik,
      pathId: CLASS_PATH_ID.wojownik_gladiator,
      experience: {
        ...createDefaultCharacter().experience,
        level: 11,
      },
    };

    const decision = createDecision(
      CLASS_ID.wojownik,
      CLASS_PATH_ID.wojownik_gladiator,
      11,
    );
    const applied = applyPathDecisionSelection(
      base,
      decision,
      ["plus2-cecha", "plus4-cha"],
      {
        "plus2-cecha": { selectedCharacteristic: "STR" },
      },
    );
    const firstRecord = applied.pathDecisionHistory[0];
    if (!firstRecord) {
      throw new Error("Expected level 11 decision record");
    }

    const replaced = replacePathDecisionRecord(
      applied,
      decision,
      firstRecord,
      ["minus1zycia-plus5cecha", "plus4-cha"],
      {
        "minus1zycia-plus5cecha": { selectedCharacteristic: "INT" },
      },
    );

    expect(gain(replaced, "STR")).toBe(0);
    expect(gain(replaced, "INT")).toBe(5);
    expect(gain(replaced, "CHA")).toBe(4);
    expect(healthGain(replaced)).toBe(-1);
    expect(replaced.pathDecisionHistory).toHaveLength(1);
  });

  it("rolls back and prunes decisions above level", () => {
    const base = {
      ...createDefaultCharacter(),
      classId: CLASS_ID.wojownik,
      pathId: CLASS_PATH_ID.wojownik_gladiator,
      experience: {
        ...createDefaultCharacter().experience,
        level: 11,
      },
    };

    const level11 = createDecision(
      CLASS_ID.wojownik,
      CLASS_PATH_ID.wojownik_gladiator,
      11,
    );
    const applied = applyPathDecisionSelection(
      base,
      level11,
      ["plus2-cecha", "plus4-cha"],
      {
        "plus2-cecha": { selectedCharacteristic: "STR" },
      },
    );
    const firstRecord = applied.pathDecisionHistory[0];
    if (!firstRecord) {
      throw new Error("Expected level 11 decision record");
    }

    const rolledBack = rollbackPathDecisionRecord(applied, firstRecord);
    expect(rolledBack.pathDecisionHistory).toHaveLength(0);
    expect(gain(rolledBack, "STR")).toBe(0);
    expect(gain(rolledBack, "CHA")).toBe(0);

    const pruned = prunePathDecisionsAboveLevel(applied, 10);
    expect(pruned.pathDecisionHistory).toHaveLength(0);
    expect(gain(pruned, "STR")).toBe(0);
    expect(gain(pruned, "CHA")).toBe(0);
  });

  it("restores previous skill rank when replacing level 1 skill-granting decision", () => {
    const paradeRef = getSkillReferenceByName("Parada");
    const martialArtsRef = getSkillReferenceByName("Sztuki Walki");
    if (!paradeRef || !martialArtsRef) {
      throw new Error("Expected Parada and Sztuki Walki skill references");
    }

    const base = {
      ...createDefaultCharacter(),
      classId: CLASS_ID.wojownik,
      pathId: CLASS_PATH_ID.wojownik_gladiator,
      experience: {
        ...createDefaultCharacter().experience,
        level: 1,
      },
      skills: {
        ...createDefaultCharacter().skills,
        [paradeRef.key]: { rank: 1 },
      },
    };

    const decision = createDecision(
      CLASS_ID.wojownik,
      CLASS_PATH_ID.wojownik_gladiator,
      1,
    );
    const applied = applyPathDecisionSelection(base, decision, ["zawodowiec"]);
    const appliedRecord = applied.pathDecisionHistory[0];
    if (!appliedRecord) {
      throw new Error("Expected level 1 decision record");
    }

    expect(applied.skills[paradeRef.key]?.rank).toBe(2);

    const replaced = replacePathDecisionRecord(
      applied,
      decision,
      appliedRecord,
      ["awanturnik"],
    );

    expect(replaced.skills[paradeRef.key]?.rank).toBe(1);
    expect(replaced.skills[martialArtsRef.key]?.rank).toBe(2);
  });

  it("adds and removes specialization abilities when decision changes", () => {
    const base = {
      ...createDefaultCharacter(),
      classId: CLASS_ID.wojownik,
      pathId: CLASS_PATH_ID.wojownik_gladiator,
      experience: {
        ...createDefaultCharacter().experience,
        level: 4,
      },
    };

    const decision = createDecision(
      CLASS_ID.wojownik,
      CLASS_PATH_ID.wojownik_gladiator,
      4,
    );
    const applied = applyPathDecisionSelection(base, decision, ["spec-topory"]);
    const appliedRecord = applied.pathDecisionHistory[0];
    if (!appliedRecord) {
      throw new Error("Expected level 4 decision record");
    }

    expect(
      applied.abilities.abilities.some(
        (ability) =>
          ability.abilityId ===
            mapV1Id(
              "abilities",
              PATH_GLADIATOR_ABILITIES.specjalizacja_topory.id,
            ) && (ability.grantedBySourceIds ?? []).length > 0,
      ),
    ).toBe(true);

    const replaced = replacePathDecisionRecord(
      applied,
      decision,
      appliedRecord,
      ["spec-miecze"],
    );

    expect(
      replaced.abilities.abilities.some(
        (ability) =>
          ability.abilityId ===
          mapV1Id(
            "abilities",
            PATH_GLADIATOR_ABILITIES.specjalizacja_topory.id,
          ),
      ),
    ).toBe(false);
    expect(
      replaced.abilities.abilities.some(
        (ability) =>
          ability.abilityId ===
          mapV1Id(
            "abilities",
            PATH_GLADIATOR_ABILITIES.specjalizacja_miecze.id,
          ),
      ),
    ).toBe(true);
  });

  it("resolves class-book abilities for Truciciel level 1 grants", () => {
    const base = {
      ...createDefaultCharacter(),
      classId: CLASS_ID.lotr,
      pathId: CLASS_PATH_ID.lotr_truciciel,
      experience: {
        ...createDefaultCharacter().experience,
        level: 1,
      },
    };

    const decision = createDecision(
      CLASS_ID.lotr,
      CLASS_PATH_ID.lotr_truciciel,
      1,
    );
    const updated = applyPathDecisionSelection(base, decision, [
      "truciciel-podstawy",
    ]);

    const poisonAbilityId = SCHOOL_ZABOJSTWO.abilities.trucizny_na_bronie.id;
    const poisonFromPath = ledgerAbilities(updated).find(
      (ability) => ability.abilityId === poisonAbilityId,
    );
    const poisonFromBook = getClassAbilityBook("lotr").find(
      (ability) => ability.id === poisonAbilityId,
    );

    expect(poisonFromPath).toBeDefined();
    expect(poisonFromBook).toBeDefined();
    const resolvedPoisonFromPath = poisonFromPath
      ? resolveAbility(poisonFromPath)
      : null;
    expect(resolvedPoisonFromPath?.description).toBe(
      poisonFromBook?.description,
    );
    expect(
      ledgerAbilities(updated).some(
        (ability) =>
          ability.abilityId === SCHOOL_PRAWA_MIKSTUR.abilities.herbalizm.id,
      ),
    ).toBe(true);
    expect(
      ledgerAbilities(updated).some(
        (ability) =>
          ability.abilityId ===
          SCHOOL_PRAWA_MIKSTUR.abilities.specyficzne_wywary.id,
      ),
    ).toBe(true);
    expect(unlockedSchoolsFromLedger(updated.grantLedger)).toContain(
      ABILITY_SCHOOL_ID.prawa_mikstur,
    );
  });

  it("keeps school unlock when another decision still grants the same school", () => {
    const base = {
      ...createDefaultCharacter(),
      classId: CLASS_ID.lotr,
      pathId: CLASS_PATH_ID.lotr_truciciel,
      experience: {
        ...createDefaultCharacter().experience,
        level: 4,
      },
    };

    const level1 = createDecision(
      CLASS_ID.lotr,
      CLASS_PATH_ID.lotr_truciciel,
      1,
    );
    const afterLevel1 = applyPathDecisionSelection(base, level1, [
      "truciciel-podstawy",
    ]);

    const syntheticSchoolDecision: PendingPathDecision = {
      decisionId: "synthetic-school-unlock",
      pathId: "synthetic-school-unlock",
      classId: CLASS_ID.lotr,
      level: 4,
      chooseCount: 1,
      options: [
        {
          optionId: "unlock-again",
          title: "unlock-again",
          grants: {
            abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.prawa_mikstur],
          },
        },
      ],
    };

    const afterLevel4 = applyPathDecisionSelection(
      afterLevel1,
      syntheticSchoolDecision,
      ["unlock-again"],
    );

    const firstRecord = afterLevel4.pathDecisionHistory.find(
      (entry) => entry.level === 1,
    );
    if (!firstRecord) throw new Error("Expected first decision record");

    const rolledBackFirst = rollbackPathDecisionRecord(
      afterLevel4,
      firstRecord,
    );
    expect(unlockedSchoolsFromLedger(rolledBackFirst.grantLedger)).toContain(
      ABILITY_SCHOOL_ID.prawa_mikstur,
    );
  });

  it("keeps overlapping stat grant after rolling back one source", () => {
    const base = createDefaultCharacter();

    const firstDecision: PendingPathDecision = {
      decisionId: "synthetic-stat-1",
      pathId: "synthetic",
      classId: CLASS_ID.wojownik,
      level: 2,
      chooseCount: 1,
      options: [
        {
          optionId: "str-plus-2",
          title: "str-plus-2",
          grants: { statBonuses: { STR: 2 } },
        },
      ],
    };
    const secondDecision: PendingPathDecision = {
      decisionId: "synthetic-stat-2",
      pathId: "synthetic",
      classId: CLASS_ID.wojownik,
      level: 3,
      chooseCount: 1,
      options: [
        {
          optionId: "str-plus-2",
          title: "str-plus-2",
          grants: { statBonuses: { STR: 2 } },
        },
      ],
    };

    const afterFirst = applyPathDecisionSelection(base, firstDecision, [
      "str-plus-2",
    ]);
    const afterSecond = applyPathDecisionSelection(afterFirst, secondDecision, [
      "str-plus-2",
    ]);

    expect(ledgerStat(afterSecond, "STR")).toBe(4);

    const firstRecord = afterSecond.pathDecisionHistory.find(
      (entry) => entry.decisionId === "synthetic-stat-1",
    );
    if (!firstRecord) throw new Error("Expected synthetic-stat-1 record");

    const rolledBack = rollbackPathDecisionRecord(afterSecond, firstRecord);
    expect(ledgerStat(rolledBack, "STR")).toBe(2);
  });

  it("keeps overlapping ability grant after rolling back one source", () => {
    const base = createDefaultCharacter();
    const abilityId = SCHOOL_OREZ.abilities.heroiczny_cios.id;

    const firstDecision: PendingPathDecision = {
      decisionId: "synthetic-ability-1",
      pathId: "synthetic",
      classId: CLASS_ID.wojownik,
      level: 2,
      chooseCount: 1,
      options: [
        {
          optionId: "grant-ability",
          title: "grant-ability",
          grants: {
            abilities: [
              {
                id: abilityId,
                name: "Heroiczny Cios",
                description: "",
                isPassive: false,
                puCost: 1,
                krag: 1,
              },
            ],
          },
        },
      ],
    };
    const secondDecision: PendingPathDecision = {
      decisionId: "synthetic-ability-2",
      pathId: "synthetic",
      classId: CLASS_ID.wojownik,
      level: 3,
      chooseCount: 1,
      options: [
        {
          optionId: "grant-ability",
          title: "grant-ability",
          grants: {
            abilities: [
              {
                id: abilityId,
                name: "Heroiczny Cios",
                description: "",
                isPassive: false,
                puCost: 1,
                krag: 1,
              },
            ],
          },
        },
      ],
    };

    const afterFirst = applyPathDecisionSelection(base, firstDecision, [
      "grant-ability",
    ]);
    const afterSecond = applyPathDecisionSelection(afterFirst, secondDecision, [
      "grant-ability",
    ]);

    const abilityAfterBoth = ledgerAbilities(afterSecond).find(
      (entry) => entry.abilityId === abilityId,
    );
    expect(abilityAfterBoth).toBeDefined();
    expect(abilityAfterBoth?.grantedBySourceIds).toHaveLength(2);
    expect(
      afterSecond.grantLedger.abilityOwnershipById[abilityId]
        ?.grantedBySourceIds.length,
    ).toBe(2);

    const firstRecord = afterSecond.pathDecisionHistory.find(
      (entry) => entry.decisionId === "synthetic-ability-1",
    );
    if (!firstRecord) throw new Error("Expected synthetic-ability-1 record");
    const secondRecord = afterSecond.pathDecisionHistory.find(
      (entry) => entry.decisionId === "synthetic-ability-2",
    );
    if (!secondRecord) throw new Error("Expected synthetic-ability-2 record");

    const rolledBack = rollbackPathDecisionRecord(afterSecond, firstRecord);
    const abilityAfterRollback = ledgerAbilities(rolledBack).find(
      (entry) => entry.abilityId === abilityId,
    );
    expect(abilityAfterRollback).toBeDefined();
    expect(abilityAfterRollback?.grantedBySourceIds).toEqual([
      buildPathDecisionSourceId(
        secondRecord.classId,
        secondRecord.pathId,
        secondRecord.level,
      ),
    ]);
    expect(
      rolledBack.grantLedger.abilityOwnershipById[abilityId]
        ?.grantedBySourceIds,
    ).toEqual([
      buildPathDecisionSourceId(
        secondRecord.classId,
        secondRecord.pathId,
        secondRecord.level,
      ),
    ]);
  });

  it("replace decision updates only that decision source ownership", () => {
    const base = createDefaultCharacter();
    const abilityId = SCHOOL_OREZ.abilities.heroiczny_cios.id;

    const firstDecision: PendingPathDecision = {
      decisionId: "synthetic-replace-1",
      pathId: "synthetic",
      classId: CLASS_ID.wojownik,
      level: 2,
      chooseCount: 1,
      options: [
        {
          optionId: "grant-ability",
          title: "grant-ability",
          grants: {
            abilities: [
              {
                id: abilityId,
                name: "Heroiczny Cios",
                description: "",
                isPassive: false,
                puCost: 1,
                krag: 1,
              },
            ],
          },
        },
        {
          optionId: "no-grant",
          title: "no-grant",
          grants: {},
        },
      ],
    };
    const secondDecision: PendingPathDecision = {
      decisionId: "synthetic-replace-2",
      pathId: "synthetic",
      classId: CLASS_ID.wojownik,
      level: 3,
      chooseCount: 1,
      options: [
        {
          optionId: "grant-ability",
          title: "grant-ability",
          grants: {
            abilities: [
              {
                id: abilityId,
                name: "Heroiczny Cios",
                description: "",
                isPassive: false,
                puCost: 1,
                krag: 1,
              },
            ],
          },
        },
      ],
    };

    const afterFirst = applyPathDecisionSelection(base, firstDecision, [
      "grant-ability",
    ]);
    const afterSecond = applyPathDecisionSelection(afterFirst, secondDecision, [
      "grant-ability",
    ]);
    const firstRecord = afterSecond.pathDecisionHistory.find(
      (entry) => entry.decisionId === "synthetic-replace-1",
    );
    if (!firstRecord) throw new Error("Expected synthetic-replace-1 record");

    const replaced = replacePathDecisionRecord(
      afterSecond,
      firstDecision,
      firstRecord,
      ["no-grant"],
    );
    const secondRecord = replaced.pathDecisionHistory.find(
      (entry) => entry.decisionId === "synthetic-replace-2",
    );
    if (!secondRecord) throw new Error("Expected synthetic-replace-2 record");

    const ownedSources =
      replaced.grantLedger.abilityOwnershipById[abilityId]
        ?.grantedBySourceIds ?? [];
    expect(ownedSources).toEqual([
      buildPathDecisionSourceId(
        secondRecord.classId,
        secondRecord.pathId,
        secondRecord.level,
      ),
    ]);
    expect(
      ledgerAbilities(replaced).some((entry) => entry.abilityId === abilityId),
    ).toBe(true);
  });

  it("produces same effective result regardless of apply order for independent grants", () => {
    const base = createDefaultCharacter();

    const statDecision: PendingPathDecision = {
      decisionId: "synthetic-order-stat",
      pathId: "synthetic",
      classId: CLASS_ID.wojownik,
      level: 2,
      chooseCount: 1,
      options: [
        {
          optionId: "plus-str",
          title: "plus-str",
          grants: { statBonuses: { STR: 2 } },
        },
      ],
    };

    const resourceDecision: PendingPathDecision = {
      decisionId: "synthetic-order-resource",
      pathId: "synthetic",
      classId: CLASS_ID.wojownik,
      level: 3,
      chooseCount: 1,
      options: [
        {
          optionId: "plus-health",
          title: "plus-health",
          grants: { resourceMaxBonuses: { health: 2 } },
        },
      ],
    };

    const statThenResource = applyPathDecisionSelection(
      applyPathDecisionSelection(base, statDecision, ["plus-str"]),
      resourceDecision,
      ["plus-health"],
    );
    const resourceThenStat = applyPathDecisionSelection(
      applyPathDecisionSelection(base, resourceDecision, ["plus-health"]),
      statDecision,
      ["plus-str"],
    );

    expect(ledgerStat(statThenResource, "STR")).toBe(
      ledgerStat(resourceThenStat, "STR"),
    );
    expect(ledgerHealth(statThenResource)).toBe(ledgerHealth(resourceThenStat));
    expect(statThenResource.grantLedger.statBonuses.STR).toEqual(
      resourceThenStat.grantLedger.statBonuses.STR,
    );
    expect(statThenResource.grantLedger.resourceMaxBonuses.health).toEqual(
      resourceThenStat.grantLedger.resourceMaxBonuses.health,
    );
  });
});
