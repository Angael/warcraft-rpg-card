import { getRaceStartingData } from "@/data/starting/raceStartingData";
import {
  createCharacterFromWizardInput,
  createInitialBaseCharacteristics,
} from "@/domain/character/creation";
import {
  applyPathDecisionSelection,
  buildPathDecisionId,
  getPathDecisionForLevel,
  rollbackPathDecisionRecord,
} from "@/lib/classPathDecisions";
import {
  getClassStarterAbilities,
  getClassStartingData,
} from "@/lib/classStartingData";
import { getRaceAbilityBook } from "@/lib/raceAbilityBook";
import { createDefaultCharacter } from "@/types/character";
import { CLASS_ID, CLASS_PATH_ID, RACE_ID } from "@/types/enums";
import { describe, expect, it } from "vitest";
import { calculatePuPools } from "./puSpending";
import {
  calculateStartingDuplicateRefundPU,
  getStartingDuplicateRefunds,
} from "./startingDuplicateRefunds";

const createSethrakRogue = () =>
  createCharacterFromWizardInput({
    characterName: "Sss",
    selectedRace: RACE_ID.sethrakowie,
    originId: "",
    selectedClass: CLASS_ID.lotr,
    selectedPath: "",
    selectedPathDefinitionPathId: "",
    baseCharacteristics: createInitialBaseCharacteristics(true),
    chosenStat: "",
    chosenAbilityId: "",
    advancedChoiceIdx: 0,
    raceData: getRaceStartingData(RACE_ID.sethrakowie),
    raceAbilityBook: getRaceAbilityBook(RACE_ID.sethrakowie),
    originData: null,
    originAbilities: [],
    classStartingData: getClassStartingData(CLASS_ID.lotr),
    classStarterAbilities: getClassStarterAbilities(CLASS_ID.lotr),
    level1PathDecision: null,
  });

describe("starting duplicate skill refunds", () => {
  it("refunds Sethrak + Łotr duplicate Unik (battle) into general PU", () => {
    const character = createSethrakRogue();
    expect(character.skills.unik.rank).toBe(1);
    expect(getStartingDuplicateRefunds(character)).toEqual([
      { skillKey: "unik", category: "battle", refundPU: 1 },
    ]);
    const pools = calculatePuPools(character);
    // Level 1: 5 general + 1 refund; basic = Łotr's 5 free basic PU.
    expect(pools.general).toEqual({ total: 6, spent: 0, remaining: 6 });
    expect(pools.basic).toEqual({ total: 5, spent: 0, remaining: 5 });
  });

  it("is idempotent and survives a persistence round-trip", () => {
    const character = createSethrakRogue();
    const first = calculatePuPools(character);
    const restored = JSON.parse(JSON.stringify(character));
    expect(calculatePuPools(restored)).toEqual(first);
    expect(calculatePuPools(restored)).toEqual(first);
  });

  it("covers legacy saves whose ledger lacks the dropped class grant", () => {
    const character = createDefaultCharacter();
    character.raceId = RACE_ID.sethrakowie;
    character.classId = CLASS_ID.lotr;
    character.skills.unik = { rank: 1 };
    character.grantLedger.skillRankGrantsByKey = {
      unik: { "race:sethrakowie": 1 },
    };
    expect(calculateStartingDuplicateRefundPU(character)).toEqual({
      basic: 0,
      general: 1,
    });
  });

  it("routes a duplicated basic skill into the basic pool", () => {
    const character = createDefaultCharacter();
    character.raceId = RACE_ID.sethrakowie;
    character.classId = CLASS_ID.lotr;
    character.grantLedger.skillRankGrantsByKey = {
      kuglarstwo: { "race:sethrakowie": 1 },
    };
    expect(calculateStartingDuplicateRefundPU(character)).toEqual({
      basic: 1,
      general: 1,
    });
  });

  it("gives nothing without overlaps", () => {
    const character = createDefaultCharacter();
    character.raceId = RACE_ID.sethrakowie;
    character.classId = CLASS_ID.kaplan;
    expect(calculateStartingDuplicateRefundPU(character)).toEqual({
      basic: 0,
      general: 0,
    });
  });

  it("refunds the shared rank with a starting path and rolls it back", () => {
    const classId = CLASS_ID.wojownik;
    const pathId = CLASS_PATH_ID.wojownik_gladiator;
    const level = 1;
    const definition = getPathDecisionForLevel(classId, pathId, level);
    if (!definition) throw new Error("Missing Gladiator level 1");
    const base = { ...createDefaultCharacter(), classId, pathId };
    base.skills.parada = { rank: 1 };

    const granted = applyPathDecisionSelection(
      base,
      {
        ...definition,
        decisionId: buildPathDecisionId(pathId, level),
        classId,
        pathId,
      },
      ["zawodowiec"],
    );
    expect(granted.skills.parada.rank).toBe(2);
    expect(calculateStartingDuplicateRefundPU(granted).general).toBe(1);

    const [record] = granted.pathDecisionHistory;
    if (!record) throw new Error("Missing Gladiator decision");
    const rolledBack = rollbackPathDecisionRecord(granted, record);
    expect(rolledBack.skills.parada.rank).toBe(1);
    expect(calculateStartingDuplicateRefundPU(rolledBack).general).toBe(0);
  });
});
