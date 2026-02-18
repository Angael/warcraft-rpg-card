import { getClassAbilityBook } from "@/data/abilities/classes/classAbilityBook";
import { createDefaultCharacter } from "@/types/character";
import type { PendingPathDecision } from "@/types/classProgression";
import { describe, expect, it } from "vitest";
import {
  applyPathDecisionSelection,
  getPathDecisionForLevel,
  prunePathDecisionsAboveLevel,
  replacePathDecisionRecord,
  rollbackPathDecisionRecord,
} from "./classPathDecisions";
import { getSkillReferenceByName } from "./skillReferenceData";

const normalize = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");

const decisionId = (
  className: string,
  pathName: string,
  level: number,
): string => `${normalize(className)}::${normalize(pathName)}::${level}`;

const createDecision = (
  className: string,
  pathName: string,
  level: number,
): PendingPathDecision => {
  const levelDecision = getPathDecisionForLevel(className, pathName, level);
  if (!levelDecision) {
    throw new Error(
      `Missing decision for ${className}/${pathName} at level ${level}`,
    );
  }

  return {
    decisionId: decisionId(className, pathName, level),
    className,
    pathName,
    level,
    prompt: levelDecision.prompt,
    chooseCount: levelDecision.chooseCount,
    options: levelDecision.options,
  };
};

describe("classPathDecisions", () => {
  it("applies selector-based and direct bonuses for Gladiator level 11", () => {
    const base = {
      ...createDefaultCharacter(),
      class: "Wojownik",
      path: "Gladiator",
      experience: {
        ...createDefaultCharacter().experience,
        level: 11,
      },
    };

    const decision = createDecision("Wojownik", "Gladiator", 11);
    const updated = applyPathDecisionSelection(
      base,
      decision,
      ["plus2-cecha", "plus4-cha"],
      {
        "plus2-cecha": { selectedCharacteristic: "STR" },
      },
    );

    expect(updated.characteristics.STR.bonus).toBe(2);
    expect(updated.characteristics.CHA.bonus).toBe(4);
    expect(updated.pathDecisionHistory).toHaveLength(1);
    expect(
      updated.pathDecisionHistory[0]?.selectedOptions[0]?.selectedParameters,
    ).toEqual({ selectedCharacteristic: "STR" });
  });

  it("replaces decision and correctly rolls back previous effects", () => {
    const base = {
      ...createDefaultCharacter(),
      class: "Wojownik",
      path: "Gladiator",
      experience: {
        ...createDefaultCharacter().experience,
        level: 11,
      },
    };

    const decision = createDecision("Wojownik", "Gladiator", 11);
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

    expect(replaced.characteristics.STR.bonus).toBe(0);
    expect(replaced.characteristics.INT.bonus).toBe(5);
    expect(replaced.characteristics.CHA.bonus).toBe(4);
    expect(replaced.resources.maxHealthBonus).toBe(-1);
    expect(replaced.pathDecisionHistory).toHaveLength(1);
  });

  it("rolls back and prunes decisions above level", () => {
    const base = {
      ...createDefaultCharacter(),
      class: "Wojownik",
      path: "Gladiator",
      experience: {
        ...createDefaultCharacter().experience,
        level: 11,
      },
    };

    const level11 = createDecision("Wojownik", "Gladiator", 11);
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
    expect(rolledBack.characteristics.STR.bonus).toBe(0);
    expect(rolledBack.characteristics.CHA.bonus).toBe(0);

    const pruned = prunePathDecisionsAboveLevel(applied, 10);
    expect(pruned.pathDecisionHistory).toHaveLength(0);
    expect(pruned.characteristics.STR.bonus).toBe(0);
    expect(pruned.characteristics.CHA.bonus).toBe(0);
  });

  it("restores previous skill rank when replacing level 1 skill-granting decision", () => {
    const paradeRef = getSkillReferenceByName("Parada");
    const martialArtsRef = getSkillReferenceByName("Sztuki Walki");
    if (!paradeRef || !martialArtsRef) {
      throw new Error("Expected Parada and Sztuki Walki skill references");
    }

    const base = {
      ...createDefaultCharacter(),
      class: "Wojownik",
      path: "Gladiator",
      experience: {
        ...createDefaultCharacter().experience,
        level: 1,
      },
      skills: {
        ...createDefaultCharacter().skills,
        [paradeRef.key]: { rank: 1 },
      },
    };

    const decision = createDecision("Wojownik", "Gladiator", 1);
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
      class: "Wojownik",
      path: "Gladiator",
      experience: {
        ...createDefaultCharacter().experience,
        level: 4,
      },
    };

    const decision = createDecision("Wojownik", "Gladiator", 4);
    const applied = applyPathDecisionSelection(base, decision, ["spec-topory"]);
    const appliedRecord = applied.pathDecisionHistory[0];
    if (!appliedRecord) {
      throw new Error("Expected level 4 decision record");
    }

    expect(
      applied.abilities.abilities.some(
        (ability) =>
          ability.name === "Specjalizacja: Topory" &&
          ability.pathBadge === "Gladiator",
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
        (ability) => ability.name === "Specjalizacja: Topory",
      ),
    ).toBe(false);
    expect(
      replaced.abilities.abilities.some(
        (ability) => ability.name === "Specjalizacja: Miecze",
      ),
    ).toBe(true);
  });

  it("resolves class-book abilities for Truciciel level 1 grants", () => {
    const base = {
      ...createDefaultCharacter(),
      class: "Łotr",
      path: "Truciciel",
      experience: {
        ...createDefaultCharacter().experience,
        level: 1,
      },
    };

    const decision = createDecision("Łotr", "Truciciel", 1);
    const updated = applyPathDecisionSelection(base, decision, [
      "truciciel-podstawy",
    ]);

    const poisonFromPath = updated.abilities.abilities.find(
      (ability) => ability.name === "Trucizny na Bronie",
    );
    const poisonFromBook = getClassAbilityBook("Łotr").find(
      (ability) => ability.name === "Trucizny na Bronie",
    );

    expect(poisonFromPath).toBeDefined();
    expect(poisonFromBook).toBeDefined();
    expect(poisonFromPath?.description).toBe(poisonFromBook?.description);
    expect(
      updated.abilities.abilities.some(
        (ability) => ability.name === "„Herbalizm”",
      ),
    ).toBe(true);
    expect(
      updated.abilities.abilities.some(
        (ability) => ability.name === "„Specyficzne Wywary”",
      ),
    ).toBe(true);
    expect(updated.abilities.unlockedClassAbilitySchools).toContain(
      "prawa_mikstur",
    );
  });

  it("keeps school unlock when another decision still grants the same school", () => {
    const base = {
      ...createDefaultCharacter(),
      class: "Łotr",
      path: "Truciciel",
      experience: {
        ...createDefaultCharacter().experience,
        level: 4,
      },
    };

    const level1 = createDecision("Łotr", "Truciciel", 1);
    const afterLevel1 = applyPathDecisionSelection(base, level1, [
      "truciciel-podstawy",
    ]);

    const syntheticSchoolDecision: PendingPathDecision = {
      decisionId: "synthetic-school-unlock",
      className: "Łotr",
      pathName: "Truciciel",
      level: 4,
      prompt: "synthetic",
      chooseCount: 1,
      options: [
        {
          optionId: "unlock-again",
          title: "unlock-again",
          description: "unlock-again",
          grants: { abilitySchoolUnlocks: ["prawa_mikstur"] },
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
    expect(rolledBackFirst.abilities.unlockedClassAbilitySchools).toContain(
      "prawa_mikstur",
    );
  });
});
