/**
 * Why: v12 keeps weapons, armour and backpack lines in one list of typed items, and equipment bonuses only as
 * switches in item descriptions. Older saves had three separate places and a typed-in total per statistic.
 * The sheet must show the same numbers after the upgrade:
 * - an item written in two places becomes one, with both descriptions;
 * - a typed-in total switches on the written bonuses that make it up;
 * - what no description explains goes to one item, "Premie wyposażenia", switched on.
 * Use in: the save readers. Reading a line of text is in domain/character/gear.ts.
 */
import {
  createGear,
  foldPolish,
  gearFromText,
  inferGearType,
} from "@/domain/character/gear";
import { parseBackpackNotes } from "@/lib/backpackNotes";
import { CHARACTERISTICS, type Characteristic } from "@/types/enums";
import type { EngineModifier } from "@/types/modifiers";
import { ARMOR_SLOTS, type GearItem } from "@/types/schemas";
import type { LegacyArmorPiece, LegacyWeapon } from "../legacyInventory";
import {
  EQUIPMENT_MODIFIER_SOURCE,
  SAVE_V12_VERSION,
  type SaveV11,
  type SaveV12,
} from "../saveV2";

const fromWeapon = (weapon: LegacyWeapon, index: number) => {
  const typed = weapon.type !== "other";
  return createGear({
    id: `weapon-${index}`,
    name: weapon.name.trim(),
    // "Other" weapons were amulets and cloaks as well as shields.
    type: typed
      ? (weapon.type as GearItem["type"])
      : weapon.damage.trim()
        ? "melee"
        : inferGearType(weapon.name),
    ...(typed ? { typePicked: true } : {}),
    count: weapon.count,
    weight: weapon.weight,
    notes: weapon.notes,
    ...(weapon.damage.trim() ? { damage: weapon.damage } : {}),
  });
};

// The old armour tile kept an empty piece for every slot.
const fromArmor = (piece: LegacyArmorPiece, index: number) =>
  piece.name.trim() || piece.armorValue || piece.notes.trim()
    ? [
        createGear({
          id: `armor-${index}`,
          name: piece.name.trim() || "Pancerz",
          type: "armor",
          typePicked: true,
          slot: ARMOR_SLOTS.find((slot) => slot === piece.slot) ?? "Tułów",
          armorValue: piece.armorValue,
          weight: piece.weight,
          notes: piece.notes,
        }),
      ]
    : [];

const material = (name: string) => foldPolish(name).slice(0, 5);

/**
 * "Skórzane rękawice" in the backpack and "Skórzany" worn on the hands are one pair: the old armour tile already
 * said which body part it was, so players wrote only the material there.
 */
const namesPiece = (line: GearItem, piece: GearItem) =>
  line.type === "armor" &&
  piece.type === "armor" &&
  line.slot === piece.slot &&
  !/\s/.test(piece.name) &&
  /\s/.test(line.name) &&
  material(line.name) === material(piece.name);

/**
 * Merges a backpack line into the same item from the weapon list. Returns false when there is no certain
 * match: exactly one item with this name, or whose long name the line quotes, or a worn piece it names.
 */
function mergeLine(item: GearItem, line: string, owned: Set<GearItem>) {
  const name = foldPolish(item.name);
  const text = foldPolish(line);
  const matches = [...owned].filter((other) => {
    const known = foldPolish(other.name);
    return (
      known === name ||
      (known.length >= 10 && text.includes(known)) ||
      namesPiece(item, other)
    );
  });
  const [match] = matches;
  if (
    !match ||
    matches.length > 1 ||
    match.count !== item.count ||
    (match.weight && item.weight && match.weight !== item.weight)
  )
    return false;
  owned.delete(match);
  if (namesPiece(item, match)) match.name = item.name;
  match.weight ||= item.weight;
  const before = foldPolish(match.notes);
  const added = foldPolish(item.notes);
  const quoted = foldPolish(match.name) !== name;
  // Keep one description when it already says what the other one does.
  if (before.includes(added) || (quoted && before && text.includes(before)))
    return true;
  match.notes = added.includes(before)
    ? item.notes
    : `${match.notes.trim()}\n${item.notes}`;
  return true;
}

function legacyGear({ weapons, equipment }: SaveV11) {
  const gear = [
    ...(weapons ?? []).map(fromWeapon),
    ...(equipment.armor ?? []).flatMap(fromArmor),
  ];
  const owned = new Set(gear);
  for (const [index, line] of (equipment.inventoryNotes ?? "")
    .split(/\r?\n/)
    .entries()) {
    if (!line.trim()) continue;
    const item = gearFromText(line, `note-${index}`);
    item.name ||= "Przedmiot";
    if (!mergeLine(item, line, owned)) gear.push(item);
  }
  return gear;
}

type Key = Characteristic | "UM" | "armor";
const KEYS: readonly Key[] = [...CHARACTERISTICS, "UM", "armor"];
type Totals = Map<Key, number>;

const signed = (amount: number) => (amount > 0 ? `+${amount}` : String(amount));

function equipmentKey({ source, temporary, target }: EngineModifier) {
  if (source !== EQUIPMENT_MODIFIER_SOURCE || temporary) return undefined;
  if (target.kind === "armor") return "armor";
  return target.kind === "characteristic" ? target.stat : undefined;
}

/** Switches on the written bonuses that fit in the totals, and takes them off. */
function switchOn(item: GearItem, totals: Totals) {
  const enabled: number[] = [...(item.enabledBonuses ?? [])];
  for (const token of parseBackpackNotes(item.notes, null)) {
    if (token.kind !== "bonus" || token.formula || token.amounts) continue;
    const { amount, start } = token;
    if (!amount || enabled.includes(start)) continue;
    const keys =
      token.token === "all"
        ? CHARACTERISTICS
        : KEYS.filter((key) => key === token.token);
    const fits = (key: Key) => {
      const left = totals.get(key) ?? 0;
      return (
        Math.sign(left) === Math.sign(amount) &&
        Math.abs(left) >= Math.abs(amount)
      );
    };
    if (!keys.length || !keys.every(fits)) continue;
    for (const key of keys) totals.set(key, (totals.get(key) ?? 0) - amount);
    enabled.push(start);
  }
  if (enabled.length) item.enabledBonuses = enabled.sort((a, b) => a - b);
}

const RANDOM_STAT = /\+(\d+)\s+losowej\s+(?:statystyki|cechy)/giu;

/** "+2 losowej statystyki, +2 losowej statystyki" with exactly WS +2 and SPT +2 unexplained names them. */
function nameRandomStats(gear: GearItem[], totals: Totals) {
  const left = CHARACTERISTICS.filter((stat) => totals.get(stat));
  const items = gear.filter((item) => item.notes.match(RANDOM_STAT));
  const [item] = items;
  const amounts = [...(item?.notes.matchAll(RANDOM_STAT) ?? [])].map((match) =>
    Number(match[1]),
  );
  if (
    !item ||
    items.length > 1 ||
    amounts.length !== left.length ||
    new Set(amounts).size !== 1 ||
    left.some((stat) => totals.get(stat) !== amounts[0])
  )
    return;
  const stats = [...left];
  item.notes = item.notes.replace(
    RANDOM_STAT,
    (_text, amount) => `+${amount} ${stats.shift()}`,
  );
  switchOn(item, totals);
}

/** A staff gives UM by the rules, and players typed it in without writing it down. */
function nameStaffBonus(gear: GearItem[], totals: Totals) {
  const staff = gear.find(
    (item) => foldPolish(item.name) === "kostur" && !item.notes.trim(),
  );
  if (!staff || (totals.get("UM") ?? 0) < 5) return;
  staff.notes = "+5 UM";
  switchOn(staff, totals);
}

/** One item that holds what no description explains. */
function leftover(totals: Totals): GearItem[] {
  const lines: string[] = [];
  const common = totals.get("WS");
  if (common && CHARACTERISTICS.every((stat) => totals.get(stat) === common)) {
    lines.push(`${signed(common)} do wszystkich cech`);
    for (const stat of CHARACTERISTICS) totals.delete(stat);
  }
  for (const key of KEYS) {
    const amount = totals.get(key);
    if (amount)
      lines.push(`${signed(amount)} ${key === "armor" ? "pancerza" : key}`);
  }
  if (!lines.length) return [];
  const notes = lines.join("\n");
  return [
    createGear({
      id: "equipment-total",
      name: "Premie wyposażenia",
      type: "other",
      typePicked: true,
      notes,
      enabledBonuses: [...notes.matchAll(/^./gm)].map((match) => match.index),
    }),
  ];
}

export function migrateV11ToV12(save: SaveV11): SaveV12 {
  const { weapons: _weapons, equipment, bumBonusFromEquipment, ...kept } = save;
  const totals: Totals = new Map();
  if (bumBonusFromEquipment) totals.set("UM", bumBonusFromEquipment);
  const modifiers = (save.modifiers ?? []).filter((modifier) => {
    const key = equipmentKey(modifier);
    if (!key) return true;
    totals.set(key, (totals.get(key) ?? 0) + modifier.amount);
    return false;
  });

  const gear = legacyGear(structuredClone(save));
  for (const item of gear) switchOn(item, totals);
  nameRandomStats(gear, totals);
  nameStaffBonus(gear, totals);

  return {
    ...kept,
    schemaVersion: SAVE_V12_VERSION,
    modifiers,
    gear: [...gear, ...leftover(totals)],
    equipment: {
      items: equipment.items ?? [],
      currency: equipment.currency,
      encumbrance: equipment.encumbrance ?? 0,
    },
  };
}
