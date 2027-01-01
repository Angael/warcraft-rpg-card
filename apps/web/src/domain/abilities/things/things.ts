/**
 * Why: things of the handbook's rules (packages/handbook › things.ts) as they lie in the open character's backpack:
 * how many there are, taking and adding them, and the coins of the purse.
 * Use in: prices and uses (domain/abilities/use) and the "use" button. Pure.
 * Keep out: which ability makes or takes what (handbook).
 */
import { createGear, isOnCharacter } from "@/domain/character/gear";
import type { Character } from "@/types/character";
import type { GearItem } from "@/types/schemas";
import type { ResourceField } from "@wrpg/campaign";
import {
  HANDBOOK_ENTRIES,
  THING_RULES,
  type ThingId,
  isThing,
  isThingId,
  stripLinks,
} from "@wrpg/handbook";

export type Coin = "silver" | "gold";
/** Where a price is paid from: a resource, the alchemist's own preparation, things of the backpack or coins. */
export type Pool =
  | ResourceField
  | "alchemyPreparationPoints"
  | `gear:${ThingId}`
  | `coin:${Coin}`;

export const thingOf = (pool: string): ThingId | undefined => {
  const id = pool.startsWith("gear:") ? pool.slice(5) : "";
  return isThingId(id) ? id : undefined;
};
const coinOf = (pool: string): Coin | undefined =>
  pool === "coin:silver" ? "silver" : pool === "coin:gold" ? "gold" : undefined;

export const COIN_NAMES: Record<Coin, string> = {
  silver: "Srebro",
  gold: "Złoto",
};

/** Items that are this thing, carried by the character. */
export const itemsOf = (
  { gear }: Pick<Character, "gear">,
  thing: ThingId,
): GearItem[] =>
  gear.filter(
    (item) =>
      // "Prosta Trucizna" is drunk: it is not a dose for weapons.
      !item.alchemyId &&
      item.count > 0 &&
      isOnCharacter(item) &&
      isThing(thing, item.name),
  );

export const countOf = (character: Pick<Character, "gear">, thing: ThingId) =>
  itemsOf(character, thing).reduce((sum, { count }) => sum + count, 0);

/** Points left in it; undefined when the pool is an ordinary resource. */
export const inStore = (
  character: Character,
  pool: Pool,
): number | undefined => {
  const thing = thingOf(pool);
  if (thing) return countOf(character, thing);
  const coin = coinOf(pool);
  return coin && character.equipment.currency[coin];
};

/** Where so many are paid from; undefined when the sheet cannot know and only says it (handbook › things.ts). */
export const storeFor = (
  character: Character,
  resource: string,
  amount: number,
): Pool | undefined => {
  if (resource === "silver" || resource === "gold")
    return character.equipment.currency[resource] >= amount
      ? `coin:${resource}`
      : undefined;
  if (!isThingId(resource)) return undefined;
  return THING_RULES[resource].isMade || countOf(character, resource) >= amount
    ? `gear:${resource}`
    : undefined;
};

/** What a use did to one item, so that it can be taken back. */
export interface Moved {
  /** As it was, or as it was made. */
  item: GearItem;
  by: number;
}

const changed = (gear: readonly GearItem[], { item, by }: Moved): GearItem[] =>
  gear.some(({ id }) => id === item.id)
    ? gear.flatMap((it) =>
        it.id !== item.id
          ? [it]
          : it.count + by > 0
            ? [{ ...it, count: it.count + by }]
            : [],
      )
    : by > 0
      ? [...gear, { ...item, count: by }]
      : [...gear];

const withMoved = (character: Character, moved: readonly Moved[]) =>
  moved.length
    ? { ...character, gear: moved.reduce(changed, character.gear) }
    : character;

export const putBack = (character: Character, moved: readonly Moved[]) =>
  withMoved(
    character,
    moved.map(({ item, by }) => ({ item, by: -by })),
  );

/** Pays with things and coins. `picked`: the item to take first. */
export const takeFromStore = (
  character: Character,
  paid: readonly { pool: Pool; amount: number }[],
  picked?: string,
): { character: Character; moved: Moved[] } => {
  const moved: Moved[] = [];
  let next = character;
  for (const { pool, amount } of paid) {
    const coin = coinOf(pool);
    if (coin) next = withCoins(next, coin, -amount);
    const thing = thingOf(pool);
    if (!thing) continue;
    let left = amount;
    const items = itemsOf(next, thing).sort(
      (a, b) => Number(b.id === picked) - Number(a.id === picked),
    );
    for (const item of items) {
      const by = Math.min(left, item.count);
      if (by <= 0) break;
      left -= by;
      const move = { item, by: -by };
      moved.push(move);
      next = withMoved(next, [move]);
    }
  }
  return { character: next, moved };
};

const withCoins = (
  character: Character,
  coin: Coin,
  by: number,
): Character => ({
  ...character,
  equipment: {
    ...character.equipment,
    currency: {
      ...character.equipment.currency,
      [coin]: Math.max(0, character.equipment.currency[coin] + by),
    },
  },
});

export const giveCoinsBack = (
  character: Character,
  paid: readonly { pool: Pool; amount: number }[],
) =>
  paid.reduce((next, { pool, amount }) => {
    const coin = coinOf(pool);
    return coin ? withCoins(next, coin, amount) : next;
  }, character);

export interface Made {
  thing: ThingId;
  /** Which of `kindsOf`. */
  name: string;
  count: number;
}

/** What can be made: four poisons, or just the thing. */
export const kindsOf = (
  thing: ThingId,
): { name: string; label: string; notes: string }[] => {
  const { name, kinds } = THING_RULES[thing];
  if (!kinds) return [{ name, label: name, notes: "" }];
  const table = HANDBOOK_ENTRIES.find(({ id }) => id === kinds.table);
  const rows = table && "rows" in table ? (table.rows ?? []) : [];
  return rows.map(([kind = "", text = ""]) => ({
    name: `${kinds.name}${stripLinks(kind)}`,
    label: stripLinks(kind),
    notes: stripLinks(text),
  }));
};

/** Adds it to the same thing already in the backpack, or as a new item. */
export const putIntoPack = (
  character: Character,
  { thing, name, count }: Made,
): { character: Character; moved: Moved[] } => {
  const same = itemsOf(character, thing).find((item) => item.name === name);
  const kind = kindsOf(thing).find((it) => it.name === name);
  const move = {
    item:
      same ??
      createGear({
        name,
        weight: THING_RULES[thing].weight,
        notes: kind?.notes ?? "",
        ...(thing === "trucizna" || thing.startsWith("sok-")
          ? {}
          : { type: "other" as const }),
      }),
    by: count,
  };
  return { character: withMoved(character, [move]), moved: [move] };
};
