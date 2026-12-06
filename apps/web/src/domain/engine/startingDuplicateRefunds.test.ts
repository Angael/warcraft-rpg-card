import {
  createCharacterFromWizardInput,
  createInitialBaseCharacteristics,
} from "@/domain/character/creation";
import { defaultClassChoices } from "@/domain/character/creationOptions";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import {
  CHARACTER_STORAGE_KEY,
  loadCharacterFromStorage,
  toPersistedCharacter,
} from "@/domain/save/persist";
import { calculatePuPools } from "@/lib/puSpending";
import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";

const createSethrakRogue = () =>
  createCharacterFromWizardInput({
    characterName: "Sss",
    raceId: "race:sethrakowie",
    originId: "",
    classId: "class:lotr",
    pathId: "",
    baseCharacteristics: createInitialBaseCharacteristics(true),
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

  it("refunds the shared rank with a starting path and rolls it back", () => {
    const classId = "class:wojownik";
    const pathId = "classPath:wojownik:gladiator";
    const base = { ...createDefaultCharacter(), classId, pathId };

    const granted = {
      ...base,
      pathOptionIds: ["pathOption:wojownik:gladiator:1:zawodowiec"],
    };
    // Ranks are derived (#35): read them from the engine, not the stored cache.
    const rank = (character: typeof granted) =>
      deriveCharacter(character).skills["skill:parada"]?.rank;
    expect(rank(granted)).toBe(2);
    expect(deriveCharacter(granted).startingDuplicateRefunds.general).toBe(1);

    const rolledBack = { ...granted, pathOptionIds: [] };
    expect(rank(rolledBack)).toBe(1);
    expect(deriveCharacter(rolledBack).startingDuplicateRefunds.general).toBe(
      0,
    );
  });
});
