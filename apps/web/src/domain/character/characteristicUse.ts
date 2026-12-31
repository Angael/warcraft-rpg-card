/**
 * Why: which characteristics a character's abilities really count from, so a player knows where a point
 * goes before splitting the pool. Counts the abilities it has and those in the books it can buy from:
 * a characteristic named in a formula (chance, damage, cost, range, cooldown, text) or behind UM.
 * Use in: the wizard's characteristics step.
 * Keep out: values (derive()) and advice (data/recommendedCharacteristics).
 */
import {
  abilityBookInputOf,
  buildAbilityBook,
} from "@/domain/abilities/abilityBook";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { CLASS_BUM_FORMULA_BY_CLASS_ID } from "@/lib/calculations";
import type { Character } from "@/types/character";
import { CHARACTERISTICS, type Characteristic, isClassId } from "@/types/enums";

export interface CharacteristicUse {
  /** How many abilities were read. */
  abilities: number;
  um: {
    /** The characteristics the class's UM is made of. */
    from: Characteristic[];
    /** Names of the abilities that count from UM. */
    names: string[];
  };
  /** Names of the abilities with the characteristic in a formula, and of those that reach it only through UM. */
  uses: Record<Characteristic, { direct: string[]; viaUm: string[] }>;
}

/** The handbook's shortcut as a value: not the "+3 SPT" an ability gives. */
const mentions = (text: string, shortcut: string) =>
  new RegExp(
    `(?<![\\p{L}])(?<!(?:^|[^\\d/])[+–-]\\s?\\d+ )${shortcut}(?![\\p{L}])`,
    "u",
  ).test(text);

export const characteristicUse = (character: Character): CharacteristicUse => {
  const derived = deriveCharacter(character);
  const ids = new Set([
    ...character.abilities.abilities.map(({ abilityId }) => abilityId),
    ...buildAbilityBook(abilityBookInputOf(character, derived)).flatMap(
      ({ circles }) =>
        circles.flatMap(({ offers }) =>
          offers.map(({ ability }) => ability.id),
        ),
    ),
  ]);
  const abilities = [...ids].flatMap((id) => handbookAbility(id) ?? []);
  const read = abilities.map(({ name, description, tables }) => ({
    name,
    text: `${description} ${(tables ?? [])
      .flatMap(({ rows }) => rows.flat())
      .join(" ")}`,
  }));
  const formula = isClassId(character.classId)
    ? CLASS_BUM_FORMULA_BY_CLASS_ID[character.classId]
    : "";
  const from = CHARACTERISTICS.filter((c) => formula.includes(c));
  const withUm = read.filter(({ text }) => mentions(text, "UM"));
  const uses = Object.fromEntries(
    CHARACTERISTICS.map((c) => {
      const direct = read.filter(({ text }) => mentions(text, c));
      return [
        c,
        {
          direct: direct.map(({ name }) => name),
          viaUm: from.includes(c)
            ? withUm
                .filter((ability) => !direct.includes(ability))
                .map(({ name }) => name)
            : [],
        },
      ];
    }),
  ) as CharacteristicUse["uses"];
  return {
    abilities: abilities.length,
    um: { from, names: withUm.map(({ name }) => name) },
    uses,
  };
};
