import {
  CLASS_STARTER_KITS,
  getInitialStarterKitSelections,
  resolveStarterKitItems,
} from "@/data/starting/classStarterKits";
import {
  getOriginStartingData,
  getRaceStartingData,
} from "@/data/starting/raceStartingData";
import { getPathDecisionForLevel } from "@/lib/classPathDecisions";
import {
  getClassStarterAbilities,
  getClassStartingData,
} from "@/lib/classStartingData";
import { getRaceAbilityBook } from "@/lib/raceAbilityBook";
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

  it("keeps overlapping grants for starting PU refunds", () => {
    const mapped = mapSkillRanks({ parada: { rank: 1 } }, [
      { skillKey: "parada", rank: 1 },
      { skillKey: "sztuki-walki", rank: 2 },
    ]);

    expect(mapped).toEqual([
      { skillKey: "parada", rank: 1, previousRank: 1 },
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
      chosenAbilityId: "",
      advancedChoiceIdx: 0,
      raceData: getRaceStartingData(raceId),
      raceAbilityBook: raceBook,
      originData: getOriginStartingData(raceId, originId),
      originAbilities,
      classStartingData: getClassStartingData(classId),
      classStarterAbilities: getClassStarterAbilities(classId),
      level1PathDecision: getPathDecisionForLevel(classId, pathId, 1),
      starterKit: null,
      starterKitSelections: {},
    });

    expect(character.isCreated).toBe(true);
    expect(character.name).toBe("Varian");
    expect(character.originId).toBe(originId);
    expect(character.pendingPathDecisions).toHaveLength(1);
    expect(
      character.abilities.abilities.some(
        (a) => a.abilityId === "ability:furia:gniew",
      ),
    ).toBe(true);
    expect(character.skills.atletyka.rank).toBe(2);
    expect(character.physicalAttributes.size).toBe("Średni");
  });

  it("initializes size from race and origin exceptions", () => {
    const raceId = RACE_ID.aqir;
    const originId = ORIGIN_ID.aqir__nerubianie;
    const classId = CLASS_ID.wojownik;
    const character = createCharacterFromWizardInput({
      characterName: "Anub",
      selectedRace: raceId,
      originId,
      selectedClass: classId,
      selectedPath: "",
      selectedPathDefinitionPathId: "",
      baseCharacteristics: createInitialBaseCharacteristics(true),
      chosenStat: "STA",
      chosenAbilityId: "",
      advancedChoiceIdx: 0,
      raceData: getRaceStartingData(raceId),
      raceAbilityBook: getRaceAbilityBook(raceId),
      originData: getOriginStartingData(raceId, originId),
      originAbilities: [],
      classStartingData: getClassStartingData(classId),
      classStarterAbilities: getClassStarterAbilities(classId),
      level1PathDecision: null,
    });
    expect(character.physicalAttributes.size).toBe("Duży");
  });

  it("uses class starter ability ids for pick-one grants", () => {
    const raceId = RACE_ID.ludzie;
    const originId = ORIGIN_ID.ludzie__krolestwo_stormwind;
    const classId = CLASS_ID.paladyn;
    const pathId = CLASS_PATH_ID.paladyn_rycerz_srebrnej_dloni;
    // The wizard still picks by v1 starter id (until PR C); the sheet lists the handbook id.
    const chosenAbilityId = "school:pomsta:cios_krzyzowca";

    const character = createCharacterFromWizardInput({
      characterName: "Turalyon",
      selectedRace: raceId,
      originId,
      selectedClass: classId,
      selectedPath: pathId,
      selectedPathDefinitionPathId: "",
      baseCharacteristics: createInitialBaseCharacteristics(true),
      chosenStat: "STA",
      chosenAbilityId,
      advancedChoiceIdx: 0,
      raceData: getRaceStartingData(raceId),
      raceAbilityBook: getRaceAbilityBook(raceId),
      originData: getOriginStartingData(raceId, originId),
      originAbilities: [],
      classStartingData: getClassStartingData(classId),
      classStarterAbilities: getClassStarterAbilities(classId),
      level1PathDecision: null,
      starterKit: null,
      starterKitSelections: {},
    });

    expect(character.classCreationChoices.chosenAbility).toBe("Cios Krzyżowca");
    expect(
      character.abilities.abilities.some(
        (ability) => ability.abilityId === "ability:pomsta:cios_krzyzowca",
      ),
    ).toBe(true);
  });

  it("puts the handbook kit into the sheet's weapon, armor and notes fields", () => {
    const raceId = RACE_ID.ludzie;
    const originId = ORIGIN_ID.ludzie__krolestwo_stormwind;
    const classId = CLASS_ID.wojownik;
    const kit = CLASS_STARTER_KITS[classId];

    const character = createCharacterFromWizardInput({
      characterName: "Varian",
      selectedRace: raceId,
      originId,
      selectedClass: classId,
      selectedPath: "",
      selectedPathDefinitionPathId: "",
      baseCharacteristics: createInitialBaseCharacteristics(true),
      chosenStat: "STA",
      chosenAbilityId: "",
      advancedChoiceIdx: 0,
      raceData: getRaceStartingData(raceId),
      raceAbilityBook: getRaceAbilityBook(raceId),
      originData: getOriginStartingData(raceId, originId),
      originAbilities: [],
      classStartingData: getClassStartingData(classId),
      classStarterAbilities: getClassStarterAbilities(classId),
      level1PathDecision: null,
      starterKit: kit,
      starterKitSelections: {
        bron: "topor_tarcza",
        bron_miotana: "oszczepy",
      },
    });

    expect(character.weapons.map((weapon) => weapon.name)).toEqual([
      "Topór jednoręczny",
      "Tarcza",
      "Oszczep",
    ]);
    expect(character.weapons[2]).toMatchObject({
      type: "thrown",
      count: 3,
      weight: 1,
    });
    expect(character.equipment.armor).toEqual([
      expect.objectContaining({
        name: "Kolczuga",
        slot: "Tułów",
        armorValue: 1.25,
      }),
    ]);
    expect(character.equipment.inventoryNotes).toBe(
      "Prowiant na 5 dni · 0.5 j.",
    );
  });
});

describe("class starter kits", () => {
  it("defines unique choice/option ids and a non-empty kit for every class", () => {
    for (const kit of Object.values(CLASS_STARTER_KITS)) {
      expect(kit.items.length).toBeGreaterThan(0);
      const choiceIds = kit.choices.map((c) => c.choiceId);
      expect(new Set(choiceIds).size).toBe(choiceIds.length);
      for (const choice of kit.choices) {
        const optionIds = choice.options.map((o) => o.optionId);
        expect(optionIds.length).toBeGreaterThan(1);
        expect(new Set(optionIds).size).toBe(optionIds.length);
      }
      const initial = getInitialStarterKitSelections(kit);
      expect(resolveStarterKitItems(kit, initial).length).toBe(
        kit.items.length +
          kit.choices.reduce(
            (n, c) => n + (c.options[0]?.items.length ?? 0),
            0,
          ),
      );
    }
  });
});
