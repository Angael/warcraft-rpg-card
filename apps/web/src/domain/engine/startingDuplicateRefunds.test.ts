import {
  createCharacterFromWizardInput,
  recommendedCharacteristics,
} from "@/domain/character/creation";
import { defaultClassChoices } from "@/domain/character/creationOptions";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import {
  CHARACTER_STORAGE_KEY,
  loadCharacterFromStorage,
  toPersistedCharacter,
} from "@/domain/save/persist";
import { calculatePuPools } from "@/lib/puSpending";
import { type Character, createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { startingDuplicateRefunds } from "./startingDuplicateRefunds";

const createSethrakRogue = () =>
  createCharacterFromWizardInput({
    characterName: "Sss",
    raceId: "race:sethrakowie",
    originId: "",
    classId: "class:lotr",
    pathId: "",
    baseCharacteristics: recommendedCharacteristics(""),
    grantChoices: defaultClassChoices("class:lotr"),
    size: "Średni",
  });

describe("starting duplicate skill refunds", () => {
  it("refunds Sethrak + Łotr duplicate Unik (battle) into general PU", () => {
    const character = createSethrakRogue();
    expect(character.skills["skill:unik"].rank).toBe(1);
    expect(deriveCharacter(character).startingDuplicateRefunds).toEqual({
      basic: 0,
      general: 1,
    });
    const pools = calculatePuPools(character);
    // Level 1: 5 general + 1 refund; basic = Łotr's 5 free basic PU.
    expect(pools.general).toEqual({ total: 6, spent: 0, remaining: 6 });
    expect(pools.basic).toEqual({ total: 5, spent: 0, remaining: 5 });
  });

  it("is idempotent and survives a persistence round-trip", async () => {
    const character = createSethrakRogue();
    const first = calculatePuPools(character);
    const restored = await loadCharacterFromStorage({
      getItem: (key) =>
        key === CHARACTER_STORAGE_KEY
          ? JSON.stringify(toPersistedCharacter(character))
          : null,
    });
    expect(calculatePuPools(restored)).toEqual(first);
    expect(calculatePuPools(restored)).toEqual(first);
  });

  it("gives nothing without overlaps", () => {
    const character = createDefaultCharacter();
    character.raceId = "race:sethrakowie";
    character.classId = "class:kaplan";
    expect(deriveCharacter(character).startingDuplicateRefunds).toEqual({
      basic: 0,
      general: 0,
    });
  });

  const refundsOf = (identity: Partial<Character>) =>
    deriveCharacter({ ...createDefaultCharacter(), ...identity })
      .startingDuplicateRefunds;

  it("refunds nothing when the path gives the level above the class (#78)", () => {
    const gladiator: Partial<Character> = {
      classId: "class:wojownik",
      pathId: "classPath:wojownik:gladiator",
      pathOptionIds: ["pathOption:wojownik:gladiator:1:zawodowiec"],
    };
    const derived = deriveCharacter({
      ...createDefaultCharacter(),
      ...gladiator,
    });
    expect(derived.skills["skill:parada"]?.rank).toBe(2);
    expect(derived.startingDuplicateRefunds).toEqual({ basic: 0, general: 0 });
  });

  it("refunds a level the class and the path both give", () => {
    // Mnich and Droga Równowagi's "Zakonnik" both give "Koncentracja (1)".
    expect(
      refundsOf({
        classId: "class:mnich",
        pathId: "classPath:mnich:droga_rownowagi",
      }),
    ).toEqual({ basic: 0, general: 1 });
  });

  it("keeps rank 2 and refunds only against a race that already gives level 2", () => {
    const barbarian: Partial<Character> = {
      classId: "class:wojownik",
      pathId: "classPath:wojownik:dziki_barbarzynca",
      pathOptionIds: ["pathOption:wojownik:dziki_barbarzynca:1:opt_3"],
    };
    const derived = deriveCharacter({
      ...createDefaultCharacter(),
      ...barbarian,
    });
    expect(derived.skills["skill:sztuka_przetrwania"]?.rank).toBe(2);
    expect(derived.startingDuplicateRefunds.basic).toBe(0);
    // Ankoanie: "Sztuka Przetrwania (1 i 2)".
    expect(
      refundsOf({
        ...barbarian,
        raceId: "race:jinyu",
        originId: "origin:jinyu:ankoanie",
      }).basic,
    ).toBe(1);
  });

  it("counts each repeated level once across three sources", () => {
    const ranks = {
      "skill:parada": [
        { sourceId: "race:x", amount: 1 },
        { sourceId: "class:wojownik", amount: 1 },
        {
          sourceId: "pathLevel:wojownik:gladiator:1",
          amount: 2,
          firstRank: 2,
        },
      ],
    };
    expect(
      startingDuplicateRefunds(ranks, {
        raceId: "race:x",
        classId: "class:wojownik",
        pathId: "classPath:wojownik:gladiator",
      }),
    ).toEqual({ basic: 0, general: 1 });
  });
});
