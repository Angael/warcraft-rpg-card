import { getRaceAbilityBook } from "@/data/abilities/races/raceAbilityBook";
import {
  getClassStarterAbilities,
  getClassStartingData,
} from "@/data/starting/classStartingData";
import {
  getOriginStartingData,
  getRaceStartingData,
} from "@/data/starting/raceStartingData";
import { getPathDecisionForLevel } from "@/lib/classPathDecisions";
import { CLASS_ID, CLASS_PATH_ID, ORIGIN_ID, RACE_ID } from "@/types/enums";
import { describe, expect, it } from "vitest";
import {
  BASE_CHARACTERISTIC_POOL,
  buildValueCountMap,
  createCharacterFromWizardInput,
  createInitialBaseCharacteristics,
  getBaseValueOptions,
  mapSkillRanks,
  statLabel,
} from "./creation";

describe("character creation helpers", () => {
  it("creates dev-mode base characteristics from the default pool", () => {
    const initial = createInitialBaseCharacteristics(true);
    expect(Object.values(initial)).toEqual(BASE_CHARACTERISTIC_POOL);
  });

  it("builds available base value options respecting assigned duplicates", () => {
    const baseCharacteristics = createInitialBaseCharacteristics(false);
    baseCharacteristics.WS = 18;
    baseCharacteristics.BS = 18;

    const poolCounts = buildValueCountMap(BASE_CHARACTERISTIC_POOL);
    const assignedCounts = buildValueCountMap(
      Object.values(baseCharacteristics),
    );
    const options = getBaseValueOptions(
      "STR",
      baseCharacteristics,
      poolCounts,
      assignedCounts,
    );

    expect(options.some((option) => option.value === "18")).toBe(false);
    expect(options.some((option) => option.value === "20")).toBe(true);
  });

  it("keeps current value selectable even if the pool is otherwise exhausted", () => {
    const baseCharacteristics = createInitialBaseCharacteristics(false);
    baseCharacteristics.WS = 18;
    baseCharacteristics.BS = 18;

    const poolCounts = buildValueCountMap(BASE_CHARACTERISTIC_POOL);
    const assignedCounts = buildValueCountMap(
      Object.values(baseCharacteristics),
    );
    const options = getBaseValueOptions(
      "WS",
      baseCharacteristics,
      poolCounts,
      assignedCounts,
    );

    expect(options.some((option) => option.value === "18")).toBe(true);
  });

  it("maps skill grants to skill keys and skips weaker duplicates", () => {
    const mapped = mapSkillRanks({ parada: { rank: 1 } }, [
      { skillKey: "parada", rank: 1 },
      { skillKey: "sztuki-walki", rank: 2 },
    ]);

    expect(mapped).toEqual([
      { skillKey: "sztuki-walki", rank: 2, previousRank: 0 },
    ]);
  });

  it("formats stat labels consistently", () => {
    expect(statLabel("STR", 2)).toBe("STR (Siła) +2");
  });

  it("builds a created character with grants and pending decisions", () => {
    const raceId = RACE_ID.ludzie;
    const originId = ORIGIN_ID.ludzie__krolestwo_stormwind;
    const classId = CLASS_ID.wojownik;
    const pathId = CLASS_PATH_ID.wojownik_gladiator;
    const raceBook = getRaceAbilityBook(raceId);
    const originAbilities =
      raceBook?.origins.find((origin) => origin.originId === originId)
        ?.abilities ?? [];

    const character = createCharacterFromWizardInput({
      characterName: "Varian",
      selectedRace: raceId,
      originId,
      selectedClass: classId,
      selectedPath: pathId,
      selectedPathDefinitionPathId: pathId,
      baseCharacteristics: createInitialBaseCharacteristics(true),
      chosenStat: "STA",
      chosenAbility: "",
      advancedChoiceIdx: 0,
      raceData: getRaceStartingData(raceId),
      raceAbilityBook: raceBook,
      originData: getOriginStartingData(raceId, originId),
      originAbilities,
      classStartingData: getClassStartingData(classId),
      classStarterAbilities: getClassStarterAbilities(classId),
      level1PathDecision: getPathDecisionForLevel(classId, pathId, 1),
    });

    expect(character.isCreated).toBe(true);
    expect(character.name).toBe("Varian");
    expect(character.originId).toBe(originId);
    expect(character.pendingPathDecisions).toHaveLength(1);
    expect(
      character.abilities.abilities.some(
        (a) => a.abilityId === "school:furia:furia_gniew",
      ),
    ).toBe(true);
    expect(character.skills.atletyka.rank).toBe(2);
  });
});
