import { formulaValuesOf } from "@/domain/character/formulaValues";
import { hasHealth } from "@/domain/character/vital";
/**
 * Why: what the open character can do with an ability right now, in numbers: the handbook's actions
 * (packages/handbook › abilityUses) with this character's price changes, formulas, pools and weapons.
 * Use in: the "use" button and applyUse.ts. Pure.
 * Keep out: what was already used (useStatus.ts) and changing the character (applyUse.ts).
 */
import {
  type CatalogCreature,
  getCatalogCreature,
} from "@/domain/companions/creatureCatalog";
import { summonCount } from "@/domain/companions/summons";
import {
  type CharacterDerived,
  deriveCharacter,
} from "@/domain/engine/characterDerived";
import { applyCostOps } from "@/domain/engine/handbookUnlocks";
import { type FormulaValues, resolveFormulas } from "@/lib/formula";
import type { Character } from "@/types/character";
import { ENERGY_HOLDS, type ResourceField, customField } from "@wrpg/campaign";
import {
  ABILITY_TEXT_INDEX,
  type AbilityUse,
  type Amount,
  ENGINE_ABILITY_INDEX,
  type LimitUnit,
  type UseCost,
  type UseStay,
  readAbilityUses,
} from "@wrpg/handbook";

export interface Price {
  resource: UseCost["resource"];
  amount: number;
  /** Where it is paid from. Absent when the sheet does not keep this resource: then nothing is taken. */
  pool?: ResourceField;
}

export interface OwnStay {
  turns?: number;
  minutes?: number;
  upkeep?: Price[];
  each?: string;
  rolled?: true;
  single?: true;
}

export interface OwnUse
  extends Pick<
    AbilityUse,
    | "at"
    | "verb"
    | "byHand"
    | "certain"
    | "fullOnFail"
    | "againOnFail"
    | "castTurns"
  > {
  /** Stable: `<handbook id>` or `<handbook id>#<at>`. Saved. */
  key: string;
  abilityId: string;
  /** The first words of the action, or the ability's name. */
  name: string;
  prices: Price[];
  /** Paid once beside what `per` multiplies. */
  once?: Price[];
  options?: {
    id: string;
    label: string;
    prices: Price[];
    once?: Price[];
    usual?: true;
    stays?: Pick<OwnStay, "turns" | "minutes" | "upkeep">;
  }[];
  /** Which of `options` was picked, once it was. */
  option?: string;
  per?: { label: string; min?: 0; max?: number };
  limits: { times: number; every: number; unit: LimitUnit }[];
  stays?: OwnStay;
  isStance?: boolean;
  /** Creatures it calls, one entry per phrase of the rule. `usual` null: the rule leaves the number to dice. */
  calls?: { creatures: CatalogCreature[]; usual: number | null }[];
  /** Every phrase of `calls` comes, not one of them. */
  isTogether?: true;
}

/** The player's own resource that keeps a handbook one the app has no field for, by its name. */
const OWN_NAMES: Partial<Record<UseCost["resource"], RegExp>> = {
  vengeance: /pomst/i,
  scrap: /złom/i,
  soulShard: /fragment\p{L}* dusz/iu,
  comboPoints: /kombinacj/i,
  patronFavor: /^sp$|przychylno|siła paktu/i,
  cosmicPower: /^km$|kosmiczn/i,
  voltage: /napięci/i,
  agilityCharge: /ładun\p{L}* zwinno/iu,
};

const FIELDS: Partial<Record<UseCost["resource"], ResourceField>> = {
  energy: "energy",
  rage: "rage",
  stamina: "stamina",
  health: "health",
  triumph: "triumph",
  runicPower: "runicPower",
  preparation: "preparationPoints",
  destiny: "destinyPoints",
};

const poolOf = (
  { resources }: Character,
  resource: UseCost["resource"],
): ResourceField | undefined => {
  const field = FIELDS[resource];
  // A Constellar has no Życie: what would be paid with it goes from Energia (character/vital).
  if (field === "health" && !hasHealth(resources))
    return resources.energy && "energy";
  if (field === "energy" || field === "rage") return resources[field] && field;
  if (field === "triumph" || field === "runicPower")
    return resources[field] && field;
  if (field) return field;
  const own = OWN_NAMES[resource];
  const custom = resources.custom.find(({ name }) => own?.test(name));
  return custom && customField(custom.id);
};

/** Points left in a pool now. */
export const inPool = (
  { resources }: Character,
  pool: ResourceField,
): number => {
  switch (pool) {
    case "destinyPoints":
    case "preparationPoints":
      return resources[pool];
    case "health":
    case "energy":
    case "rage":
    case "stamina":
    case "triumph":
    case "runicPower":
      return resources[pool]?.current ?? 0;
    default:
      return (
        resources.custom.find(({ id }) => customField(id) === pool)?.current ??
        0
      );
  }
};

/** "3+1/20 SPT" for this character; undefined when it needs a number the sheet does not have. */
export const numberOf = (
  amount: Amount,
  values: FormulaValues | null,
  madness = 0,
): number | undefined => {
  if (typeof amount === "number") return amount;
  const mad = /^(?:(\d+)\+)?(\d+)\/(\d+) Szaleństwa$/.exec(amount);
  if (mad)
    return (
      Number(mad[1] ?? 0) +
      Math.floor((madness * Number(mad[2])) / Number(mad[3]))
    );
  if (!values) return undefined;
  const text = resolveFormulas(amount, values, true)
    .map((part) => (part.type === "text" ? part.text : part.result))
    .join("");
  const value = Number(text.replace(",", ".").replace("−", "-"));
  return Number.isNaN(value) ? undefined : Math.max(0, Math.floor(value));
};

/** Which printed price applies, when the character makes it plain. */
const isOption = (id: string, character: Character): boolean | undefined => {
  if (id === "warrior" || id === "otherClass")
    return (id === "warrior") === (character.classId === "class:wojownik");
  if (id === "energy" || id === "rage") return Boolean(character.resources[id]);
  if (/^(?:one|two)Handed/.test(id)) {
    const held = character.gear.filter(
      ({ type, inUse }) => inUse && (type === "melee" || type === "ranged"),
    );
    return (
      !held.length ||
      held.some(({ twoHanded }) => id.startsWith("two") === Boolean(twoHanded))
    );
  }
  return undefined;
};

const actionsOf = (id: string, derived: CharacterDerived): AbilityUse[] => {
  const entry = ABILITY_TEXT_INDEX.abilities[id];
  return entry
    ? readAbilityUses(
        id,
        entry,
        // One the character does not own (stories) has its printed numbers.
        (
          derived.abilities[id] ?? {
            mechanics: ENGINE_ABILITY_INDEX.mechanics[id],
          }
        ).mechanics,
      )
    : [];
};

/** The use as it is with one of its prices picked: it may last and be kept up differently. */
export const withOption = (use: OwnUse, id: string | undefined): OwnUse => {
  const option = use.options?.find((it) => it.id === id);
  if (!option) return use;
  const { stays } = option;
  return {
    ...use,
    option: option.id,
    ...(stays ? { stays: { ...use.stays, ...stays } } : {}),
  };
};

/** What the character can do with this ability; empty when there is nothing for the sheet to settle. */
export const usesOf = (character: Character, abilityId: string): OwnUse[] => {
  const derived = deriveCharacter(character);
  const values = formulaValuesOf(character);
  const level = character.experience.level;
  const entry = ABILITY_TEXT_INDEX.abilities[abilityId];
  const ops = (derived.abilities[abilityId]?.modifications ?? []).flatMap(
    (part) => part.ops,
  );
  const pricesOf = (cost: UseCost[]): Price[] => {
    const known = cost.map(({ resource, amount }) => ({
      resource,
      amount: numberOf(amount, values) ?? 0,
    }));
    return applyCostOps(known, ops).map(({ resource, amount }) => {
      const pool = poolOf(character, resource);
      return { resource, amount, ...(pool ? { pool } : {}) };
    });
  };
  /** What price changes of paths and talents do not touch. */
  const plainPricesOf = (cost: UseCost[]): Price[] =>
    cost.map(({ resource, amount }) => {
      const pool = poolOf(character, resource);
      return {
        resource,
        amount: numberOf(amount, values) ?? 0,
        ...(pool ? { pool } : {}),
      };
    });

  /** What changes the price of a use changes it once, not for each target, when a part of it is paid once. */
  const partsOf = (part: { cost: UseCost[]; once?: UseCost[] }) =>
    part.once
      ? { prices: plainPricesOf(part.cost), once: pricesOf(part.once) }
      : { prices: pricesOf(part.cost) };
  const lasting = ({ turns, minutes, upkeep }: UseStay) => ({
    turns: numberOf(turns ?? 0, values),
    minutes: numberOf(minutes ?? 0, values),
    ...(upkeep ? { upkeep: plainPricesOf(upkeep) } : {}),
  });

  return actionsOf(abilityId, derived).map((use): OwnUse => {
    const { cost, once, options, per, limits, stays, calls, at, ...rest } = use;
    const matching = options?.filter(
      ({ id }) => isOption(id, character) !== false,
    );
    const left = matching?.length ? matching : options;
    const [only] = left ?? [];
    // Held up by stopping one's own Energia (campaign › ENERGY_HOLDS): it lasts even where no duration is printed.
    const isHeld = ENERGY_HOLDS.get(abilityId) === "effect" && !stays;
    return {
      ...rest,
      ...(at ? { at } : {}),
      key: at ? `${abilityId}#${at}` : abilityId,
      abilityId,
      name: at ?? entry?.name ?? "",
      ...partsOf(
        left?.length === 1 && only ? only : { cost, ...(once ? { once } : {}) },
      ),
      ...(left && left.length > 1
        ? {
            options: left.map(({ id, label, usual, stays, ...part }) => ({
              id,
              label,
              ...partsOf(part),
              ...(usual ? { usual } : {}),
              ...(stays ? { stays: lasting(stays) } : {}),
            })),
          }
        : {}),
      ...(per
        ? {
            per: {
              label: per.label,
              ...(per.min === 0 ? { min: 0 as const } : {}),
              ...(per.max === undefined
                ? {}
                : { max: Math.max(1, numberOf(per.max, values) ?? 30) }),
            },
          }
        : {}),
      limits: limits.flatMap(({ times, ...limit }) => {
        const number = numberOf(times, values, character.madness);
        return number ? [{ ...limit, times: number }] : [];
      }),
      ...(isHeld ? { stays: { single: true as const } } : {}),
      ...(stays
        ? {
            stays: {
              ...stays,
              upkeep: undefined,
              ...lasting({
                ...stays,
                ...(left?.length === 1 ? only?.stays : {}),
              }),
            },
          }
        : {}),
      ...(calls && entry?.summons
        ? {
            calls: entry.summons.flatMap((summon) => {
              const creatures = summon.creatures.flatMap(
                (id) => getCatalogCreature(id) ?? [],
              );
              const { count, dice } = summonCount(summon, level);
              return creatures.length
                ? [{ creatures, usual: dice ? null : count }]
                : [];
            }),
            ...(calls === "together" ? { isTogether: true as const } : {}),
          }
        : {}),
    };
  });
};
