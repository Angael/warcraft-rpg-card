/**
 * Why: "Awanse (x)" count from the level an ability was gained at, and a bonus for a situation stays beside the number.
 * The amounts of every entry are checked by `pnpm test:abilities`; here are the rules of counting.
 */
import { buildAbilityItems } from "@/components/abilities/abilityItems";
import { applyUse } from "@/domain/abilities/use/applyUse";
import { usesOf } from "@/domain/abilities/use/uses";
import { setAbilityTakenAt } from "@/domain/character/mutations";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { type Character, createDefaultCharacter } from "@/types/character";
import type { Ability } from "@/types/schemas/abilities";
import { ALL_ADVANCES } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { deriveCharacter } from "./characterDerived";
import { otherwise } from "./situational";

const POPE = "ability:swiatlo_kaplana:pontyfikat"; // Awanse (4): +1/20 CHA krytyka
const CROW = "ability:dzikosc:forma_wrony";
const WALRUS = "ability:dzikosc:forma_morsa";
const FIRE = "ability:rownowaga:ksiezycowy_ogien";
const SHADOW = "ability:cien:forma_cienia";
const SHROOM = "ability:wielka_ksiega_grzybow:zgrzybialy_osobnik";
const TURN = { fight: 1, turn: 1, clock: 600, day: 1 };

const hero = (
  abilities: Partial<Ability>[],
  level = 9,
  more: Partial<Character> = {},
): Character => {
  const base = createDefaultCharacter();
  return characterFromSave(
    toSave({
      ...base,
      classId: "class:druid",
      ...more,
      isCreated: true,
      experience: { ...base.experience, level },
      characteristics: {
        ...base.characteristics,
        CHA: { ...base.characteristics.CHA, base: 40 },
      },
      abilities: {
        ...base.abilities,
        abilities: abilities.map((it) => ({
          bought: true,
          ...it,
        })) as Ability[],
      },
    }),
  );
};
const crit = (character: Character) =>
  deriveCharacter(character).derivedStats.criticalChance.bonus.total;
const switchOn = (character: Character, id: string) => {
  const use = usesOf(character, id).find(({ stays }) => stays);
  if (!use) throw new Error("no button");
  return applyUse(character, use, "success", [], TURN).character;
};

describe("Awanse", () => {
  it("work from the level of the purchase plus their number", () => {
    const plain = crit(hero([]));
    expect(crit(hero([{ abilityId: POPE, takenAtLevel: 6 }]))).toBe(plain);
    expect(
      crit(hero([{ abilityId: POPE, takenAtLevel: 5 }])),
    ).toBeGreaterThanOrEqual(plain + 2);
  });

  it("wait while the level is unknown, until the player picks it", () => {
    const old = hero([{ abilityId: POPE }]);
    expect(deriveCharacter(old).abilities[POPE]?.gainedAt).toBeUndefined();
    const known = setAbilityTakenAt(old, 0, 2);
    expect(deriveCharacter(known).abilities[POPE]).toMatchObject({
      gainedAt: 2,
      advances: 7,
    });
    expect(crit(known)).toBeGreaterThan(crit(old));
    expect(
      characterFromSave(toSave(known)).abilities.abilities[0]?.takenAtLevel,
    ).toBe(2);
  });

  it("of an ability a path gives count as the path says", () => {
    const priest = hero([], 18, {
      classId: "class:czarnoksieznik",
      pathId: "classPath:czarnoksieznik:czarownik_pustki",
      classPathId: "classPath:czarnoksieznik:czarownik_pustki",
      pathOptionIds: [
        "pathOption:czarnoksieznik:czarownik_pustki:18:swiadek_nienazwanego",
      ],
    });
    expect(deriveCharacter(priest).abilities[SHADOW]?.gainedAt).toBe(
      ALL_ADVANCES,
    );
    const fungal = hero([], 12, {
      raceId: "race:zarodnikowce",
    } as Partial<Character>);
    expect(deriveCharacter(fungal).abilities[SHROOM]).toMatchObject({
      gainedAt: 8,
      advances: 4,
    });
  });
});

describe("a situation", () => {
  const run = (character: Character) => {
    const derived = deriveCharacter(character);
    const now = derived.movement.run;
    return {
      now,
      other: otherwise(derived, (it) => it.movement.bonus.run, now, " j."),
    };
  };

  it("is listed beside the number, which stays the one on land", () => {
    const base = hero([{ abilityId: CROW }]);
    expect(run(base).other).toEqual([]);
    const { now, other } = run(switchOn(base, CROW));
    expect(now).toBe(run(base).now);
    expect(other).toEqual([
      expect.objectContaining({ label: "W locie", value: `${now + 1} j.` }),
    ]);
  });

  it("takes the place of the one on land", () => {
    const base = hero([{ abilityId: WALRUS }]);
    const walrus = switchOn(base, WALRUS);
    expect(run(walrus).now).toBe(run(base).now - 3);
    expect(run(walrus).other[0]).toMatchObject({
      label: "W wodzie",
      value: `${run(base).now + 5} j.`,
    });
  });

  it("stands on the card of an ability it changes", () => {
    const character = hero([{ abilityId: FIRE }]);
    const card = buildAbilityItems(
      character.abilities.abilities,
      deriveCharacter(character),
    ).find(({ ability }) => ability.abilityId === FIRE)?.derived;
    expect(card?.otherwise?.szansa?.map(({ label }) => label)).toEqual(
      expect.arrayContaining([
        "W nocy pod gołym niebem",
        "W zamkniętym miejscu",
      ]),
    );
  });
});

it("„Rozlicz lot” is there only in Forma Wrony", () => {
  const base = hero([{ abilityId: CROW }]);
  const labels = (character: Character) =>
    usesOf(character, CROW).map(({ verb }) => verb);
  expect(labels(base)).not.toContain("Rozlicz lot");
  expect(labels(switchOn(base, CROW))).toContain("Rozlicz lot");
});
