/**
 * A companion as the sheet shows it: the handbook's stat block (or the player's own), with worn barding,
 * the numbers of the mount a bone mount was raised from, and the owner's values put into formulas.
 * Used by the companion cards and the campaign. Rider's penalties are in domain/engine/riding.ts.
 */
import {
  type FormulaSegment,
  type FormulaValues,
  resolveFormulas,
} from "@/lib/formula";
import { ruleNumber, tableRow } from "@/lib/handbookRules";
import type { Companion, CompanionBlock } from "@/types/companions";
import { CHARACTERISTICS } from "@/types/enums";
import { type ModifiedBlock, modifyBlock } from "./companionModifications";
import {
  type CatalogCreature,
  HEAVIEST_ARMORS,
  UNDEAD_MOUNT_ID,
  getCatalogCreature,
} from "./creatureCatalog";

const EMPTY_BLOCK: CompanionBlock = {
  type: "",
  size: "",
  stats: {},
  characteristics: {},
  abilities: [],
};

export const createCompanionBlock = (): CompanionBlock =>
  structuredClone(EMPTY_BLOCK);

const signed = (raw: string | undefined) =>
  Number((raw ?? "0").replace(/\s/g, ""));

/** "odp. typowi wierzch. +5" and "X+5" read against the living mount's value. */
const relativeTo = (value: string, base: string | undefined) => {
  const match = /^(?:odp\. typowi wierzch\.|X)\s*([+-]\s*\d+)?(\s*j\.)?$/.exec(
    value,
  );
  if (!match) return value;
  if (base === undefined) return undefined;
  const amount = /^-?\d+/.exec(base)?.[0];
  if (!match[1] || amount === undefined) return base;
  return `${Number(amount) + signed(match[1])}${match[2] ? " j." : ""}`;
};

/** A bone mount's block, built on the mount it was in life; without one its values stay relative. */
export const undeadMountBlock = (
  undead: CompanionBlock,
  living: CompanionBlock | undefined,
): CompanionBlock => {
  if (!living) return undead;
  const stats: CompanionBlock["stats"] = {};
  for (const [key, value] of Object.entries(undead.stats) as [
    keyof CompanionBlock["stats"],
    string,
  ][]) {
    const resolved = relativeTo(value, living.stats[key]);
    if (resolved !== undefined) stats[key] = resolved;
  }
  if (living.stats.charge) stats.charge = living.stats.charge;
  if (living.stats.run) stats.run = living.stats.run;
  const livingChance = /(\d+)%/.exec(living.stats.attack ?? "")?.[1];
  if (livingChance)
    stats.attack = undead.stats.attack?.replace(
      /szansa odpowiadająca typowi wierzchowca ([+-]\d+)/i,
      (_, bonus: string) => `${Number(livingChance) + signed(bonus)}%`,
    );
  const characteristics: CompanionBlock["characteristics"] = {};
  for (const stat of CHARACTERISTICS) {
    const value = undead.characteristics[stat];
    const resolved = value && relativeTo(value, living.characteristics[stat]);
    if (resolved) characteristics[stat] = resolved;
  }
  return {
    type: living.type,
    size: living.size,
    stats,
    characteristics,
    abilities: [...undead.abilities, ...living.abilities],
  };
};

const BARDING_TABLE = tableRow("table:zbroje_wierzchowcow", "Zestaw");
/** Barding sets, lightest first; a mount wears up to its „Najcięższy pancerz”. */
export const BARDINGS = [
  { id: "item:zbroja_z_tkaniny", label: "Tkanina", column: "Tkanina" },
  { id: "item:zbroja_skorzana", label: "Skóra", column: "Skóra" },
  { id: "item:zbroja_lekka", label: "Pancerz lekki", column: "Pancerz lekki" },
  {
    id: "item:zbroja_plytowa",
    label: "Pancerz płytowy",
    column: "Pancerz płytowy",
  },
].map(({ column, ...set }) => ({
  ...set,
  armor: ruleNumber(BARDING_TABLE[column]),
}));
export type Barding = (typeof BARDINGS)[number];

export const wearableBardings = (block: CompanionBlock): Barding[] =>
  BARDINGS.slice(
    0,
    HEAVIEST_ARMORS.findIndex((armor) => armor === block.stats.heaviestArmor) +
      1,
  );

export interface CompanionView {
  name: string;
  /** What it is when the name is the player's own ("Koń bitewny"). */
  kindName: string;
  creature?: CatalogCreature;
  image?: string;
  /** With worn barding in `stats.armor` (rounded down like the character's) and the player's modifications. */
  block: CompanionBlock;
  /** What the modified numbers were and what changed them. */
  boosts: ModifiedBlock["boosts"];
  barding?: Barding;
}

const catalogBlock = ({
  creatureId,
  baseCreatureId,
}: Companion): CompanionBlock | undefined => {
  const creature = getCatalogCreature(creatureId);
  return creature?.id === UNDEAD_MOUNT_ID
    ? undeadMountBlock(
        creature.block,
        getCatalogCreature(baseCreatureId)?.block,
      )
    : creature?.block;
};

/** The bare stat block: the player's own or the handbook's, without barding and modifications. */
export const companionBlock = (companion: Companion): CompanionBlock =>
  companion.block ?? catalogBlock(companion) ?? EMPTY_BLOCK;

const plainName = (companion: Companion): string =>
  companion.name.trim() ||
  getCatalogCreature(companion.creatureId)?.name ||
  "Bez nazwy";

/** " (2)" when others of the same owner have this name too; hidden ones count, so numbers stay in a fight. */
const nameNumber = (
  companion: Companion,
  owned: readonly Companion[],
): string => {
  const name = plainName(companion);
  const namesakes = owned.filter((other) => plainName(other) === name);
  return namesakes.length > 1
    ? ` (${namesakes.findIndex(({ id }) => id === companion.id) + 1})`
    : "";
};

/** `owned`: all companions of its owner, to tell apart those of one name. */
export const companionView = (
  companion: Companion,
  owned: readonly Companion[] = [],
): CompanionView => {
  const creature = getCatalogCreature(companion.creatureId);
  const bare = companionBlock(companion);
  const barding = wearableBardings(bare).find(
    ({ id }) => id === companion.armorId,
  );
  const ownArmor = bare.stats.armor ?? "";
  const armored =
    barding && /^\d*$/.test(ownArmor)
      ? {
          ...bare,
          stats: {
            ...bare.stats,
            armor: String(Math.floor(Number(ownArmor) + barding.armor)),
          },
        }
      : bare;
  const ownName = companion.name.trim();
  // A bone mount says whose bones they are.
  const bones =
    creature?.id === UNDEAD_MOUNT_ID
      ? getCatalogCreature(companion.baseCreatureId)?.name
      : undefined;
  return {
    name: plainName(companion) + nameNumber(companion, owned),
    kindName: [ownName && creature?.name, bones].filter(Boolean).join(", "),
    ...(creature ? { creature } : {}),
    ...(creature?.image ? { image: creature.image } : {}),
    ...modifyBlock(armored, companion.modifications),
    ...(barding ? { barding } : {}),
  };
};

/** A stat for this owner: "20+1/2 SPT" with its calculation, or the text as it stands. */
export const statSegments = (
  value: string,
  values: FormulaValues | null,
): FormulaSegment[] =>
  values
    ? resolveFormulas(value, values, true)
    : [{ type: "text", text: value }];

/** The number a stat starts with, once formulas are worked out ("25+1/2 CHA [rozmiar…]"); null when it has none. */
export const statNumber = (
  value: string | undefined,
  values: FormulaValues | null,
): number | null => {
  if (!value) return null;
  const [first] = statSegments(value.replace(/\[.*$/, "").trim(), values);
  const text = first?.type === "formula" ? first.result : (first?.text ?? "");
  const match = /^-?\d+(?!\s*d\d|d)/.exec(text.trim());
  return match ? Number(match[0]) : null;
};

/** Życie as numbers for this owner; null when the creature has none. */
export const companionHealth = (
  { health }: Companion,
  { block }: CompanionView,
  values: FormulaValues | null,
): { current: number; max: number } | null => {
  const max = statNumber(block.stats.health, values);
  return max === null ? null : { current: Math.min(health ?? max, max), max };
};

/** Current Życie as a companion keeps it: full is null, so it stays full when the maximum grows. */
export const savedHealth = (current: number, max: number): number | null =>
  current >= max ? null : current;

/** `value` raised by a bonus from riding ("50" to "65"); "pewne" and "∞" stay. */
export const raisedStat = (
  value: string | undefined,
  bonus: number,
  values: FormulaValues | null,
): string | undefined => {
  const number = bonus ? statNumber(value, values) : null;
  return number === null ? value : String(number + bonus);
};
