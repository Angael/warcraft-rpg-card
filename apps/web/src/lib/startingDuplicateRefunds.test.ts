import { getRaceStartingData } from "@/data/starting/raceStartingData";
import {
  createCharacterFromWizardInput,
  createInitialBaseCharacteristics,
} from "@/domain/character/creation";
import { toV1ClassId, toV1RaceId } from "@/domain/character/v1IdBridge";
import { deriveFromV1 } from "@/domain/engine/fromV1";
import {
  getClassStarterAbilities,
  getClassStartingData,
} from "@/lib/classStartingData";
import { getRaceAbilityBook } from "@/lib/raceAbilityBook";
import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { calculatePuPools } from "./puSpending";
import {
  calculateStartingDuplicateRefundPU,
  getStartingDuplicateRefunds,
} from "./startingDuplicateRefunds";

const createSethrakRogue = () =>
  createCharacterFromWizardInput({
    characterName: "Sss",
    selectedRace: "race:sethrakowie",
    originId: "",
    selectedClass: "class:lotr",
    selectedPath: "",
    selectedPathDefinitionPathId: "",
    baseCharacteristics: createInitialBaseCharacteristics(true),
    chosenStat: "",
    chosenAbilityId: "",
    advancedChoiceIdx: 0,
    raceData: getRaceStartingData(toV1RaceId("race:sethrakowie")),
    raceAbilityBook: getRaceAbilityBook(toV1RaceId("race:sethrakowie")),
    originData: null,
    originAbilities: [],
    classStartingData: getClassStartingData(toV1ClassId("class:lotr")),
    classStarterAbilities: getClassStarterAbilities(toV1ClassId("class:lotr")),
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
    character.raceId = "race:sethrakowie";
    character.classId = "class:lotr";
    character.skills.unik = { rank: 1 };
    character.grantLedger.skillRankGrantsByKey = {
      unik: { "race:sethrakowie": 1 },
    };
    expect(calculateStartingDuplicateRefundPU(character)).toEqual({
      basic: 0,
      general: 1,
    });
  });

  it("gives nothing without overlaps", () => {
    const character = createDefaultCharacter();
    character.raceId = "race:sethrakowie";
    character.classId = "class:kaplan";
    expect(calculateStartingDuplicateRefundPU(character)).toEqual({
      basic: 0,
      general: 0,
    });
  });

  it("refunds the shared rank with a starting path and rolls it back", () => {
    const classId = "class:wojownik";
    const pathId = "classPath:wojownik:gladiator";
    const base = { ...createDefaultCharacter(), classId, pathId };
    base.skills.parada = { rank: 1 };

    const granted = {
      ...base,
      pathOptionIds: ["pathOption:wojownik:gladiator:1:zawodowiec"],
    };
    // Ranks are derived (#35): read them from the engine, not the stored cache.
    const rank = (character: typeof granted) =>
      deriveFromV1(character).skills.parada?.rank;
    expect(rank(granted)).toBe(2);
    expect(calculateStartingDuplicateRefundPU(granted).general).toBe(1);

    const rolledBack = { ...granted, pathOptionIds: [] };
    expect(rank(rolledBack)).toBe(1);
    expect(calculateStartingDuplicateRefundPU(rolledBack).general).toBe(0);
  });
});
