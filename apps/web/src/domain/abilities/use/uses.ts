import { changedSummons } from "@/domain/abilities/changedText";
import {
  type AttackKind,
  chargeNow,
  listOwned,
} from "@/domain/abilities/charges/charges";
import { type Pool, inStore, storeFor } from "@/domain/abilities/things/things";
import { abilitiesOn } from "@/domain/abilities/use/useStatus";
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
import type { DerivedAbility } from "@/domain/engine/derive";
import { applyCostOps } from "@/domain/engine/handbookUnlocks";
import { type FormulaValues, resolveFormulas } from "@/lib/formula";
import type { Character } from "@/types/character";
import { ENERGY_HOLDS, type ResourceField, customField } from "@wrpg/campaign";
import {
  ABILITY_TEXT_INDEX,
  type AbilityUse,
  type Amount,
  CHARGE_RULES,
  type ChargeId,
  ENGINE_ABILITY_INDEX,
  type LimitUnit,
  STANDING_THINGS,
  type ThingId,
  type UseCost,
  type UseNeed,
  type UseStay,
  isChargeId,
  readAbilityUses,
} from "@wrpg/handbook";

export interface Price {
  resource: UseCost["resource"];
  amount: number;
  /** Where it is paid from. Absent when the sheet does not keep this resource: then nothing is taken. */
  pool?: Pool;
}

export interface OwnStay {
  turns?: number;
  minutes?: number;
  upkeep?: Price[];
  each?: string;
  rolled?: true;
  single?: true;
  hits?: number;
  /** It goes with the animal form (./forms.ts). */
  withForm?: true;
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
    | "prolongs"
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
  per?: { label: string; min?: number; max?: number };
  /** `count`: for each of `per`. */
  makes?: { thing: ThingId; count: number };
  limits: { times: number; every: number; unit: LimitUnit }[];
  stays?: OwnStay;
  isStance?: boolean;
  /** Creatures it calls, one entry per phrase of the rule. `usual` null: the rule leaves the number to dice. */
  calls?: {
    creatures: CatalogCreature[];
    usual: number | null;
    /** Always this many: nothing to ask. */
    fixed?: true;
  }[];
  /** Every phrase of `calls` comes, not one of them. */
  isTogether?: true;
  /** A basic attack, no ability: `basicAttack`. */
  attack?: AttackKind;
}

/** A basic attack as a use: it costs nothing, but its damage counts for charges. */
export const basicAttack = (attack: AttackKind, name: string): OwnUse => ({
  key: `attack:${attack}:${name}`,
  abilityId: `attack:${attack}`,
  name,
  verb: "Atakuj",
  certain: false,
  prices: [],
  limits: [],
  attack,
});

/** The charge a printed cost is about. */
const CHARGE_OF: Partial<Record<UseCost["resource"], ChargeId>> = {
  vengeance: "moc-pomsty",
  scrap: "zlom",
  soulShard: "fragmenty-duszy",
  comboPoints: "zabojcza-kombinacja",
  patronFavor: "szczodrosc-pracodawcy",
  cosmicPower: "kosmiczna-moc",
  voltage: "napiecie",
  agilityCharge: "zwinnosc",
};
export const chargeOf = (resource: UseCost["resource"]) =>
  isChargeId(resource) ? resource : CHARGE_OF[resource];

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
  character: Character,
  resource: UseCost["resource"],
  amount: number,
): Pool | undefined => {
  const store = storeFor(character, resource, amount);
  if (store) return store;
  const { resources } = character;
  const field = FIELDS[resource];
  // A Constellar has no Życie: what would be paid with it goes from Energia (character/vital).
  if (field === "health" && !hasHealth(resources))
    return resources.energy && "energy";
  if (field === "energy" || field === "rage") return resources[field] && field;
  if (field === "triumph" || field === "runicPower")
    return resources[field] && field;
  if (field) return field;
  const charge = chargeOf(resource);
  if (!charge) return undefined;
  // Without the entry that gives it, the player may keep it by hand under its name.
  const custom =
    resources.custom.find(({ id }) => id === charge) ??
    resources.custom.find(({ name }) =>
      CHARGE_RULES[charge].known?.test(name.trim()),
    );
  return custom && customField(custom.id);
};

/** Points left in a pool now. */
export const inPool = (character: Character, pool: Pool): number => {
  const stored = inStore(character, pool);
  if (stored !== undefined) return stored;
  const { resources } = character;
  switch (pool) {
    case "alchemyPreparationPoints":
      return character.alchemy.alchemyPreparationPoints;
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

/** Preparation from the alchemist's own pool, as long as it has enough. */
const fromAlchemy = (character: Character, prices: Price[]): Price[] =>
  prices.map((price) =>
    price.pool === "preparationPoints" &&
    character.alchemy.alchemyPreparationPoints >= price.amount
      ? { ...price, pool: "alchemyPreparationPoints" }
      : price,
  );

/** How long it stays on for a character with these entries. */
const improvedStay = (
  { improved = [], ...stays }: UseStay,
  owned: ReadonlySet<string>,
): UseStay => {
  const better: UseStay = { ...stays };
  for (const { by, ...change } of improved)
    if (owned.has(by)) Object.assign(better, change);
  // A "stan" has no time of its own.
  return better.stance
    ? { ...better, turns: undefined, minutes: undefined }
    : better;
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
  // „Tajemny Wybuch” costs twice as much for each „Przeładowanie”.
  const overload = /^charge(\d)$/.exec(id)?.[1];
  const overloads = chargeNow(character, "przeladowanie");
  if (overload && overloads !== undefined)
    return Number(overload) === overloads;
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

/** One the character does not own (stories) can do all its rule says. */
const isMet = (
  need: UseNeed | undefined,
  character: Character,
  ability: DerivedAbility | undefined,
): boolean =>
  !need ||
  !ability ||
  ((need.advances === undefined || (ability.advances ?? 0) >= need.advances) &&
    (need.on === undefined || abilitiesOn(character.uses).includes(need.on)));

/** What the character can do with this ability; empty when there is nothing for the sheet to settle. */
export const usesOf = (character: Character, abilityId: string): OwnUse[] => {
  const derived = deriveCharacter(character);
  const values = formulaValuesOf(character);
  const level = character.experience.level;
  const entry = ABILITY_TEXT_INDEX.abilities[abilityId];
  const ops = (derived.abilities[abilityId]?.modifications ?? []).flatMap(
    (part) => part.ops,
  );
  const cheaper = character.resources.custom.reduce(
    (sum, { id, current }) =>
      isChargeId(id) &&
      CHARGE_RULES[id].cheapens?.some((it) => abilityId.startsWith(it))
        ? sum + current
        : sum,
    0,
  );
  if (cheaper)
    ops.push({ op: "addCost", resource: "energy", amount: -cheaper });
  const pricesOf = (cost: UseCost[]): Price[] => {
    const known = cost.map(({ resource, amount }) => ({
      resource,
      amount: numberOf(amount, values) ?? 0,
    }));
    return applyCostOps(known, ops).map(({ resource, amount }) => {
      const pool = poolOf(character, resource, amount);
      return { resource, amount, ...(pool ? { pool } : {}) };
    });
  };
  /** What price changes of paths and talents do not touch. */
  const plainPricesOf = (cost: UseCost[]): Price[] =>
    cost.map(({ resource, amount, least = 1 }) => {
      const number = amount === "all" ? least : (numberOf(amount, values) ?? 0);
      const pool = poolOf(character, resource, number);
      return {
        resource,
        amount:
          amount === "all"
            ? Math.max(least, pool ? inPool(character, pool) : 0)
            : number,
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

  const ability = derived.abilities[abilityId];
  const summons = changedSummons(ability) ?? entry?.summons;
  const standing = STANDING_THINGS[abilityId];
  const creature = standing && getCatalogCreature(abilityId);
  const owned = listOwned(character);
  const possible = actionsOf(abilityId, derived).filter(({ needs }) =>
    isMet(needs, character, ability),
  );
  return possible.map((use): OwnUse => {
    const {
      needs: _needs,
      cost,
      takes = [],
      makes,
      once,
      options,
      per,
      limits,
      stays: plainStays,
      calls,
      at,
      isAlchemy,
      ...rest
    } = use;
    const stays = plainStays && improvedStay(plainStays, owned);
    const matching = options?.filter(
      ({ id, needs }) =>
        isOption(id, character) !== false && isMet(needs, character, ability),
    );
    const left = matching?.length ? matching : options;
    const [only] = left ?? [];
    // Held up by stopping one's own Energia (campaign › ENERGY_HOLDS): it lasts even where no duration is printed.
    const isHeld = ENERGY_HOLDS.get(abilityId) === "effect" && !stays;
    const parts = partsOf(
      left?.length === 1 && only ? only : { cost, ...(once ? { once } : {}) },
    );
    return {
      ...rest,
      ...(at ? { at } : {}),
      key: at ? `${abilityId}#${at}` : abilityId,
      abilityId,
      name: at ?? entry?.name ?? "",
      ...parts,
      prices: [
        ...(isAlchemy ? fromAlchemy(character, parts.prices) : parts.prices),
        ...plainPricesOf(takes),
      ],
      ...(left && left.length > 1
        ? {
            options: left.map(
              ({ id, label, usual, stays, needs: _needs, ...part }) => ({
                id,
                label,
                ...partsOf(part),
                ...(usual ? { usual } : {}),
                ...(stays ? { stays: lasting(stays) } : {}),
              }),
            ),
          }
        : {}),
      ...(per
        ? {
            per: {
              label: per.label,
              ...(per.min === undefined ? {} : { min: per.min }),
              ...(per.max === undefined
                ? {}
                : { max: Math.max(1, numberOf(per.max, values) ?? 30) }),
            },
          }
        : {}),
      ...(makes
        ? {
            makes: {
              thing: makes.thing,
              count: numberOf(makes.amount ?? 1, values) ?? 1,
            },
          }
        : {}),
      limits: limits.flatMap(({ times, ...limit }) => {
        const number = numberOf(times, values, character.madness);
        return number ? [{ ...limit, times: number }] : [];
      }),
      ...(stays?.stance ? { isStance: true, verb: "Aktywuj" } : {}),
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
      ...(standing && creature && !at
        ? {
            calls: [
              {
                creatures: [creature],
                usual: standing.count ?? 1,
                ...(standing.count ? {} : { fixed: true as const }),
              },
            ],
          }
        : {}),
      ...(calls && summons
        ? {
            calls: summons.flatMap((summon) => {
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
