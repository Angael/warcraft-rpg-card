/** What riding changes for the rider, through the same derivation the sheet uses. */
import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import {
  addCompanion,
  removeCompanion,
  rideCompanion,
  updateCompanion,
} from "@/domain/character/mutations";
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import { refreshDerivedFields } from "@/domain/save/saveV2";
import type { Character } from "@/types/character";
import type { SkillKey } from "@/types/grants/unified";
import { beforeAll, describe, expect, it } from "vitest";
import { deriveCharacter } from "./characterDerived";
import {
  DEVOTION_ID,
  EASE_IN_SADDLE_ID,
  LOYALTY_ID,
  TRUST_ID,
  ridingEffects,
} from "./riding";

let onFoot: Character;
const withRank = (character: Character, rank: number): Character => ({
  ...character,
  skills: {
    ...character.skills,
    "skill:jezdziectwo": {
      rank: 0,
      boughtLevels: Array.from({ length: rank }, (_, index) => index + 1),
    },
  },
});

beforeAll(async () => {
  const character = await parseStoredCharacterAsync(dalinar);
  if (!character) throw new Error("Dalinar did not load");
  onFoot = addCompanion(character, {
    id: "horse",
    kind: "mount",
    creatureId: "creature:wierzchowiec_bojowy_duzy",
    name: "",
    health: null,
    active: false,
    note: "",
  });
});

const chance = (character: Character, id: SkillKey) =>
  deriveCharacter(character).skills[id]?.chances[0] ?? 0;

describe("riding", () => {
  it("costs 20 Unik in the saddle and nothing on foot", () => {
    const rider = withRank(onFoot, 3);
    const mounted = rideCompanion(rider, "horse");
    expect(chance(rider, "skill:unik") - chance(mounted, "skill:unik")).toBe(
      20,
    );
    expect(chance(mounted, "skill:parada")).toBe(chance(rider, "skill:parada"));
    expect(chance(rideCompanion(mounted, null), "skill:unik")).toBe(
      chance(rider, "skill:unik"),
    );
  });

  it("at rank 2 also costs 15 on battle skills and abilities", () => {
    const rider = withRank(onFoot, 2);
    const mounted = rideCompanion(rider, "horse");
    expect(chance(rider, "skill:unik") - chance(mounted, "skill:unik")).toBe(
      35,
    );
    expect(
      chance(rider, "skill:parada") - chance(mounted, "skill:parada"),
    ).toBe(15);
    expect(chance(mounted, "skill:atletyka")).toBe(
      chance(rider, "skill:atletyka"),
    );
    const total = (character: Character) =>
      deriveCharacter(character).abilities["ability:orez:heroiczny_cios"]
        ?.chanceBonus.total;
    expect((total(rider) ?? 0) - (total(mounted) ?? 0)).toBe(15);
  });

  it("adds up the riding book's bonuses", () => {
    const effects = (rank: number, ...owned: string[]) =>
      ridingEffects({
        mounted: true,
        rank,
        agility: 40,
        owns: (id) => owned.includes(id),
      });
    expect(effects(4).dodge).toBe(-10);
    expect(effects(3, EASE_IN_SADDLE_ID).dodge).toBe(-10);
    expect(effects(3, TRUST_ID)).toMatchObject({
      mountCourage: 15,
      courage: 0,
    });
    expect(effects(3, TRUST_ID, LOYALTY_ID, DEVOTION_ID)).toMatchObject({
      mountCourage: 30,
      courage: 30,
    });
  });

  it("does not save the penalties, and leaving the mount ends them", () => {
    const mounted = rideCompanion(withRank(onFoot, 2), "horse");
    const reloaded = refreshDerivedFields(mounted);
    expect(reloaded.riddenCompanionId).toBe("horse");
    expect(reloaded.modifiers).toEqual(mounted.modifiers);
    expect(mounted.companions[0]?.active).toBe(true);
    expect(
      updateCompanion(mounted, "horse", { active: false }).riddenCompanionId,
    ).toBeNull();
    expect(removeCompanion(mounted, "horse").riddenCompanionId).toBeNull();
  });
});
