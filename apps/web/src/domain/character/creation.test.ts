import {
  CLASS_STARTER_KITS,
  getInitialStarterKitSelections,
  resolveStarterKitItems,
} from "@/data/starterKits";
import { progressionOf } from "@/domain/engine/progression";
import { describe, expect, it } from "vitest";
import {
  BASE_CHARACTERISTIC_POOL,
  buildValueCountMap,
  createCharacterFromWizardInput,
  createInitialBaseCharacteristics,
  getBaseValueOptions,
  statLabel,
} from "./creation";
import { classOptions } from "./creationOptions";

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

  it("formats stat labels consistently", () => {
    expect(statLabel("STR", 2)).toBe("STR (Siła) +2");
  });

  it("builds a created character with grants and pending decisions", () => {
    const raceId = "race:ludzie";
    const originId = "origin:ludzie:krolestwo_stormwind";
    const classId = "class:wojownik";
    const pathId = "classPath:wojownik:gladiator";
    const character = createCharacterFromWizardInput({
      characterName: "Varian",
      raceId,
      originId,
      classId,
      pathId,
      baseCharacteristics: createInitialBaseCharacteristics(true),
      grantChoices: { "class:wojownik/characteristic": "sta" },
      size: "Średni",
      starterKit: null,
    });

    expect(character.isCreated).toBe(true);
    expect(character.resources.health.current).toBe(
      character.resources.health.max,
    );
    expect(character.grantChoices["class:wojownik/characteristic"]).toBe("sta");
    expect(character.name).toBe("Varian");
    expect(character.originId).toBe(originId);
    expect(progressionOf(character).pendingPathLevelIds).toEqual([
      "pathLevel:wojownik:gladiator:1",
    ]);
    expect(
      character.abilities.abilities.some(
        (a) => a.abilityId === "ability:furia:gniew",
      ),
    ).toBe(true);
    expect(character.skills["skill:atletyka"].rank).toBe(2);
    expect(character.physicalAttributes.size).toBe("Średni");
    expect(character.classCreationChoices).toMatchObject({
      chosenStat: "STA",
      freePUBasic: 3,
    });
  });

  it("stores the class starter ability pick as a grant choice", () => {
    const raceId = "race:ludzie";
    const originId = "origin:ludzie:krolestwo_stormwind";
    const classId = "class:paladyn";
    const pathId = "classPath:paladyn:rycerz_srebrnej_dloni";
    const character = createCharacterFromWizardInput({
      characterName: "Turalyon",
      raceId,
      originId,
      classId,
      pathId,
      baseCharacteristics: createInitialBaseCharacteristics(true),
      grantChoices: {
        "class:paladyn/characteristic": "sta",
        "class:paladyn/starter_ability": "cios_krzyzowca",
      },
      size: "Średni",
    });

    expect(character.classCreationChoices.chosenAbility).toBe("Cios Krzyżowca");
    expect(character.grantChoices["class:paladyn/starter_ability"]).toBe(
      "cios_krzyzowca",
    );
    expect(
      character.abilities.abilities.some(
        (ability) => ability.abilityId === "ability:pomsta:cios_krzyzowca",
      ),
    ).toBe(true);
  });

  it("puts the handbook kit into the sheet's weapon, armor and notes fields", () => {
    const raceId = "race:ludzie";
    const originId = "origin:ludzie:krolestwo_stormwind";
    const classId = "class:wojownik";
    const kit = CLASS_STARTER_KITS[classId];
    if (!kit) throw new Error("Missing starter kit");

    const character = createCharacterFromWizardInput({
      characterName: "Varian",
      raceId,
      originId,
      classId,
      pathId: "",
      baseCharacteristics: createInitialBaseCharacteristics(true),
      grantChoices: { "class:wojownik/characteristic": "sta" },
      size: "Średni",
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
    expect(Object.keys(CLASS_STARTER_KITS).sort()).toEqual(
      classOptions()
        .map((option) => option.id)
        .sort(),
    );
    for (const kit of Object.values(CLASS_STARTER_KITS)) {
      if (!kit) continue;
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
