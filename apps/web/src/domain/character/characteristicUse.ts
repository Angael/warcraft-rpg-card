/**
 * Why: which characteristics a character's abilities really count from, so a player knows where a point
 * goes before splitting the pool. Counts the abilities it has and those in the books it can buy from:
 * a characteristic named in a formula (chance, damage, cost, range, cooldown, text) or behind UM, no
 * matter which: the ability scales with it either way.
 * Use in: the wizard's characteristics step.
 * Keep out: values (derive()) and advice (data/recommendedCharacteristics).
 */
import {
  abilityBookInputOf,
  buildAbilityBook,
} from "@/domain/abilities/abilityBook";
import {
  type HandbookAbility,
  type SourceCategory,
  handbookAbility,
} from "@/domain/abilities/handbookAbilities";
import {
  type CharacterDerived,
  deriveCharacter,
  sourceLabel,
} from "@/domain/engine/characterDerived";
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
  /** The abilities that scale with each characteristic, by where they come from, most first. */
  uses: Record<Characteristic, UseSource[]>;
}

export interface UseSource {
  /** "Światło", "Księga Krwi (Ścieżka: Krwawy Apostoł)", "Rasa: Krasnoludy". */
  source: string;
  names: string[];
}

const CATEGORY: Partial<Record<SourceCategory, string>> = {
  race: "Rasa",
  origin: "Pochodzenie",
  path: "Ścieżka",
};

/** A class book by its name; an opened one also says what opened it. */
const sourceOf = (
  { schoolId, source }: HandbookAbility,
  { unlockedSchools }: CharacterDerived,
): string => {
  const opener = schoolId && unlockedSchools[schoolId]?.[0];
  if (opener)
    return `${source.label} (${sourceLabel(opener).replace(/ \(poziom \d+\)$/, "")})`;
  const category = CATEGORY[source.category];
  return category ? `${category}: ${source.label}` : source.label;
};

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
  const read = abilities.map((ability) => ({
    name: ability.name,
    source: sourceOf(ability, derived),
    text: `${ability.description} ${(ability.tables ?? [])
      .flatMap(({ rows }) => rows.flat())
      .join(" ")}`,
  }));
  const formula = isClassId(character.classId)
    ? CLASS_BUM_FORMULA_BY_CLASS_ID[character.classId]
    : "";
  const from = CHARACTERISTICS.filter((c) => formula.includes(c));
  const withUm = read.filter(({ text }) => mentions(text, "UM"));
  const sourcesOf = (c: Characteristic): UseSource[] => {
    const bySource = new Map<string, string[]>();
    for (const ability of read)
      if (
        mentions(ability.text, c) ||
        (from.includes(c) && withUm.includes(ability))
      )
        bySource.set(ability.source, [
          ...(bySource.get(ability.source) ?? []),
          ability.name,
        ]);
    return [...bySource]
      .map(([source, names]) => ({ source, names }))
      .sort((a, b) => b.names.length - a.names.length);
  };
  return {
    abilities: abilities.length,
    um: { from, names: withUm.map(({ name }) => name) },
    uses: Object.fromEntries(
      CHARACTERISTICS.map((c) => [c, sourcesOf(c)]),
    ) as CharacteristicUse["uses"],
  };
};
