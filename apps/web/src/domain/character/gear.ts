/**
 * Why: what the app knows about an item without the player filling in a form. It guesses the type from the
 * name and reads name, quantity and weight from one line of text.
 * Use in: the inventory list, creation's starter kit and the save migration.
 * Keep out: the effects of bonuses (gearEffects.ts) and changes to a character (mutations/equipment.ts).
 */
import { alchemyItem } from "@/domain/alchemy/alchemyItems";
import { parseBackpackNotes } from "@/lib/backpackNotes";
import { createId } from "@/lib/createId";
import type { ArmorSlot, GearItem, GearType } from "@/types/schemas";

/** Lower case, no Polish diacritics: "Pawęż" → "pawez". */
export const foldPolish = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("ł", "l")
    .trim();

// Word beginnings, so Polish endings don't matter. The first match wins, so "other" lines shield "Bełty do kuszy".
const TYPE_PATTERNS: readonly (readonly [GearType, RegExp])[] = [
  ["potion", /\b(?:mikstur|eliksir|potion|wywar|antidot|trucizn|olejek)/],
  [
    "other",
    /\b(?:odznak|brosz|pierscie|pierscion|naszyjnik|amulet|krzyz|oponcz|peleryn|plaszcz|talizman|bransolet|kolczyk|medalion|relikt|pas\b|znak lasu)/,
  ],
  ["shield", /\b(?:tarcz|pawez|puklerz)/],
  ["other", /\b(?:belt|strzal[ayoe]|amunicj|kolczan|naboj)/],
  [
    "thrown",
    /\b(?:oszczep|shuriken|dynamit|granat|bomb)|\b(?:do miotania|do rzucania|miotan|rzucan)/,
  ],
  [
    "ranged",
    /\b(?:kusz|luk\b|dlugi luk|pistolet|karabin|strzelb|muszkiet|garlacz|rusznic)/,
  ],
  [
    "armor",
    /\b(?:helm|czapk|czepiec|kaptur|zbroj|pancerz|kolczug|napiersnik|naramiennik|rekawic|buty\b|butow|nagolennik|nogawic|karwasz|szat[ay]\b|kurtk|tunik|plytow|skorzan)/,
  ],
  [
    "melee",
    /\b(?:miecz|topor|siekier|kostur|wloczni|sztylet|noz\b|nozem|maczug|mlot|kij\b|kos[ay]\b|halabard|rapier|szabl|bulaw|buzdygan|katan|glewi|lanc|ostrz)/,
  ],
];

/** The type a name suggests; "other" when it says nothing. */
export function inferGearType(name: string): GearType {
  const text = foldPolish(name);
  return (
    TYPE_PATTERNS.find(([, pattern]) => pattern.test(text))?.[0] ?? "other"
  );
}

/** Body part of a piece of armour, by name. The chest when the name doesn't say. */
export function inferArmorSlot(name: string): ArmorSlot {
  const text = foldPolish(name);
  if (/\b(?:helm|czapk|czepiec|kaptur)/.test(text)) return "Głowa";
  if (/\b(?:rekawic|karwasz)/.test(text)) return "Ręce";
  if (/\b(?:buty|butow|nagolennik|nogawic|spodni)/.test(text)) return "Nogi";
  return "Tułów";
}

export const isWeapon = (type: GearType) =>
  type === "melee" ||
  type === "ranged" ||
  type === "thrown" ||
  type === "shield";

/** Gear worth a look in a fight: weapons and shields, described armour, and anything else with a written bonus. */
export const isBattleGear = (item: GearItem) => {
  const { type, notes } = item;
  if (!isOnCharacter(item) || item.alchemyId) return false;
  return (
    isWeapon(type) ||
    (type === "armor" && notes.trim() !== "") ||
    (type === "other" &&
      parseBackpackNotes(notes, null).some((token) => token.kind === "bonus"))
  );
};

/** Carried by the character, not in a mount's bags. Only such items weigh on them and give anything. */
export const isOnCharacter = ({ carriedBy }: GearItem) => !carriedBy;

export const isWorn = (item: GearItem) =>
  item.type === "armor" && !item.stowed && isOnCharacter(item);

export const wornArmorValue = (item: GearItem) =>
  isWorn(item) ? item.armorValue || 0 : 0;

/** Load of a list of items, to one decimal. */
export const gearLoad = (items: readonly GearItem[]) =>
  Math.round(
    items.reduce((sum, { weight, count }) => sum + weight * count, 0) * 10,
  ) / 10;

/** An item with the fields its type needs; a plant or potion of the handbook has only its own few. */
export function createGear({
  alchemyId,
  ...item
}: Pick<GearItem, "name"> & Partial<GearItem>): GearItem {
  const alchemy = alchemyId ? alchemyItem(alchemyId) : undefined;
  if (alchemy)
    return {
      id: item.id ?? createId(),
      alchemyId,
      name: alchemy.name,
      type: alchemy.type,
      count: item.count ?? 1,
      weight: alchemy.weight,
      notes: item.notes ?? "",
      ...(item.carriedBy ? { carriedBy: item.carriedBy } : {}),
    };
  const type = item.type ?? inferGearType(item.name);
  return {
    count: 1,
    weight: 0,
    notes: "",
    ...item,
    id: item.id ?? createId(),
    type,
    ...(type === "armor"
      ? {
          slot: item.slot ?? inferArmorSlot(item.name),
          armorValue: item.armorValue ?? 0,
        }
      : {}),
  };
}

const MAX_NAME = 70;
const BULLET = /^(?:[-•*]\s+|-(?=\d+\s*[x×]))/;
/** "2x Lina", and "1 Mikstura" (with another number the name would need new grammar). */
const QUANTITY = /^(?:(\d+)\s*[x×]\s*(?=\p{L})|(1)\s+(?=[\p{L}"„]))/iu;
/** Where a name stops when no bonus or weight ends it first. */
const NAME_END =
  / · |\n| ?[[(]|, |: | [-–—] | \d+ (?:srebr|złot|miedzi|miedz)/u;

/** Removes the weights from a description, without leaving loose commas behind. */
function withoutWeights(notes: string) {
  let out = notes;
  for (const token of parseBackpackNotes(notes, null).reverse()) {
    if (token.kind !== "weight") continue;
    const before = out.slice(0, token.start).replace(/[ \t,·]+$/, "");
    const after = out.slice(token.end).replace(/^\.?[ \t]*/, "");
    out =
      before +
      (before && after && !/^[\n),.\]]/.test(after) ? " " : "") +
      after;
  }
  return out.trim();
}

/**
 * Reads one written item: "2x Lina 1 j", "Broszka +2 INT, +2 SPT", "Kostur - znaleziony w lesie".
 * Everything after the name stays in the description; only the weight moves to its own field.
 */
export function gearFromText(source: string, id?: string): GearItem {
  const line = source.trim().replace(BULLET, "");
  const quantity = QUANTITY.exec(line);
  const text = line.slice(quantity?.[0].length ?? 0);
  const tokens = parseBackpackNotes(text, null);
  const weights = tokens.filter((token) => token.kind === "weight");
  const marks = tokens.filter((token) => token.kind !== "formula");
  const written = NAME_END.exec(text)?.index ?? text.length;
  const end = Math.min(written, marks[0]?.start ?? text.length);

  let name = text.slice(0, end).trim();
  let count = Number(quantity?.[1] ?? 1);
  // "Dynamit 17 4,25 j": a number right before the weight is the quantity.
  const trailing = /^(.*\p{L}.*?)\s+(\d+)$/u.exec(name);
  if (!quantity && trailing && weights[0]?.start === end) {
    name = trailing[1]!;
    count = Number(trailing[2]);
  }
  if (name.length > MAX_NAME)
    name = name.slice(0, MAX_NAME).replace(/\s+\S*$/, "");
  const rest = text.slice(
    name.length > 0 && text.startsWith(name) && !trailing ? name.length : end,
  );
  const notes = withoutWeights(rest)
    .replace(/^(?:[·,:–—-](?:\s+|$))+/, "")
    .replace(/^\(([^()]*)\)$/, "$1")
    .trim();
  count = Math.max(1, count);
  const total = weights.reduce((sum, { weight }) => sum + weight, 0);
  return createGear({
    id,
    name: name ? name[0]!.toLocaleUpperCase("pl-PL") + name.slice(1) : "",
    count,
    weight: Math.round((total / count) * 1000) / 1000,
    notes,
  });
}
