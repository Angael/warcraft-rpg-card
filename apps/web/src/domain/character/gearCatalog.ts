import { INGREDIENT_WEIGHT } from "@/domain/alchemy/alchemyItems";
/**
 * Why: the handbook items a player can own, ready to become a GearItem: adding "Mikstura Lecząca" brings its
 * description, weight and the fields its type needs. Names, texts and numbers come from the handbook entries; only the
 * names of plain armour pieces are ours, because the handbook lists them as body parts ("Głowa").
 * Use in: the suggestions of the inventory's add field. A weight the handbook does not give stays 0.
 * Keep out: guessing from a name the player wrote (gear.ts) and starting equipment (data/starterKits.ts).
 */
import {
  ALCHEMY_INGREDIENTS,
  ALCHEMY_RECIPES,
} from "@/domain/alchemy/handbookAlchemy";
import { foldText, fuzzySearch, splitWords } from "@/lib/fuzzy";
import { ruleNumber, tableRow } from "@/lib/handbookRules";
import type { ArmorSlot, GearItem, GearType } from "@/types/schemas";
import { HANDBOOK_ENTRIES, stripLinks } from "@wrpg/handbook";
import { createGear, inferGearType } from "./gear";

export type CatalogItem = Omit<GearItem, "id" | "count">;
type Fields = Readonly<Partial<Record<string, string>>>;

/** "1.5 j." and "1,5 j." are both in the tables. */
const weightOf = ({ Waga }: Fields) =>
  Waga ? ruleNumber(Waga.replace(/(\d)\.(\d)/, "$1,$2")) : 0;

/** The tables print "d6+1/20 STR"; the sheet's dice have a count. */
const dice = (damage: string | undefined) =>
  damage && /\d/.test(damage) ? damage.replace(/^d/, "1d") : undefined;

/** Descriptions are plain text, so headings and bold lose their marks. */
const plain = (text: string | undefined) =>
  stripLinks(text ?? "")
    .replace(/^#+ /gm, "")
    .replaceAll("**", "")
    .trim();

const item = (
  name: string,
  type: GearType,
  weight: number,
  notes = "",
  more: Partial<CatalogItem> = {},
): CatalogItem => ({ name, type, weight, notes, ...more });

const WEAPONS: Partial<Record<string, GearType>> = {
  "broń jednoręczna": "melee",
  "broń dwuręczna": "melee",
  "broń miotana": "thrown",
  "broń zasięgowa jednoręczna": "ranged",
  "broń zasięgowa dwuręczna": "ranged",
};

const weaponKind = (name: string) =>
  /^kostur/i.test(name) ? "staff" : /^młot/i.test(name) ? "hammer" : "other";

const ARMOR: Partial<
  Record<
    string,
    {
      kind: NonNullable<GearItem["armorKind"]>;
      table: string;
      names: Record<ArmorSlot, string>;
    }
  >
> = {
  "pancerz płytowy": {
    kind: "plate",
    table: "table:pancerz_plytowy_wartosci_na_element_ekwipunku",
    names: {
      Głowa: "Hełm płytowy",
      Tułów: "Zbroja płytowa",
      Ręce: "Rękawice płytowe",
      Nogi: "Nogawice płytowe",
    },
  },
  "pancerz lekki": {
    kind: "light",
    table: "table:pancerz_lekki_wartosci_na_element_ekwipunku",
    names: {
      Głowa: "Hełm lekki",
      Tułów: "Zbroja lekka",
      Ręce: "Rękawice lekkie",
      Nogi: "Nogawice lekkie",
    },
  },
  "pancerz skórzany": {
    kind: "leather",
    table: "table:pancerz_skorzany_wartosci_na_element_ekwipunku",
    names: {
      Głowa: "Hełm skórzany",
      Tułów: "Zbroja skórzana",
      Ręce: "Rękawice skórzane",
      Nogi: "Nogawice skórzane",
    },
  },
  "pancerz z tkaniny": {
    kind: "cloth",
    table: "table:pancerz_z_tkaniny_wartosci_na_element_ekwipunku",
    names: {
      Głowa: "Kaptur z tkaniny",
      Tułów: "Szata z tkaniny",
      Ręce: "Rękawice z tkaniny",
      Nogi: "Nogawice z tkaniny",
    },
  },
};

/** A row of the equipment shop. Enchantments ("wzmocnienie przedmiotu") are not things one carries. */
function shopItems(
  name: string,
  category: string,
  fields: Fields,
  text: string | undefined,
): CatalogItem[] {
  const weight = weightOf(fields);
  const notes = plain(text);
  const weapon = WEAPONS[category];
  if (weapon)
    // "Oszczep/Harpun" is one row for two weapons.
    return name.split("/").map((part) =>
      item(part.trim(), weapon, weight, notes, {
        damage: dice(fields.Obrażenia),
        ...(weapon === "melee"
          ? {
              weaponKind: weaponKind(part.trim()),
              twoHanded: category === "broń dwuręczna",
            }
          : {}),
      }),
    );
  const armor = ARMOR[category];
  if (armor) {
    const slot = name as ArmorSlot;
    return [
      item(armor.names[slot], "armor", weight, notes, {
        slot,
        armorKind: armor.kind,
        armorValue: ruleNumber(tableRow(armor.table, slot).Zwyczajny),
      }),
    ];
  }
  if (category === "tarcza")
    return [
      item(name.replace(/ \(.*$/, ""), "shield", weight, notes, {
        blockChance: ruleNumber(name),
      }),
    ];
  if (category === "zbroja wierzchowca")
    return [item(`${name} wierzchowca`, "other", weight, notes)];
  if (category === "urządzenie")
    return [
      item(name, inferGearType(name), weight, notes, {
        damage: dice(/\d*d\d+(?:\+\d+)?(?= obrażeń)/.exec(notes)?.[0]),
      }),
    ];
  if (category === "wzmocnienie przedmiotu") return [];
  return [item(name.replace(/^1x /, ""), "other", weight, notes)];
}

/** What a built thing is made of and how long it takes says nothing about the finished thing. */
const NOT_NOTES = new Set([
  "Klasa",
  "Składniki",
  "Czas budowy",
  "Waga",
  "Typ",
  "Szansa na blok",
  "Obrażenia przy strzale",
]);

/** An engineer's invention or an artefact. Its rules are partly in the text and partly in the fields. */
function builtItem(
  name: string,
  fields: Fields,
  text: string | undefined,
): CatalogItem {
  const kind = fields.Typ ?? "";
  const type = kind.startsWith("broń zasięgowa")
    ? "ranged"
    : kind.startsWith("broń")
      ? "melee"
      : inferGearType(name);
  const block = fields["Szansa na blok"];
  const notes = [
    plain(text),
    ...Object.entries(fields).flatMap(([label, value]) =>
      value && !NOT_NOTES.has(label) ? [`${label}: ${plain(value)}`] : [],
    ),
  ];
  return item(name, type, weightOf(fields), notes.filter(Boolean).join("\n"), {
    damage: dice(fields["Obrażenia przy strzale"] ?? fields.Obrażenia),
    ...(type === "melee"
      ? { weaponKind: "other", twoHanded: kind.includes("dwuręczna") }
      : {}),
    ...(type === "shield" && block ? { blockChance: ruleNumber(block) } : {}),
    ...(/magiczny|artefakt/.test(fields.Klasa ?? "") ? { magical: true } : {}),
  });
}

function readCatalog(): CatalogItem[] {
  const all: CatalogItem[] = [
    ...ALCHEMY_RECIPES.map(({ id, name, weight, effect }) =>
      item(name, "potion", weight, plain(effect), { alchemyId: id }),
    ),
    // Before the shop: there the same herbs have only a price.
    ...ALCHEMY_INGREDIENTS.map(({ id, name, sourceExcerpt }) =>
      item(name, "other", INGREDIENT_WEIGHT, plain(sourceExcerpt), {
        alchemyId: id,
      }),
    ),
  ];
  const built: CatalogItem[] = [];
  for (const entry of HANDBOOK_ENTRIES) {
    const { name, text } = entry;
    if (entry.kind === "item")
      all.push(
        ...shopItems(name, entry.category ?? "", entry.fields ?? {}, text),
      );
    if (entry.kind !== "recipe") continue;
    const { category, fields = {} } = entry;
    if (category === "gotowanie")
      built.push(item(name, "other", 0, plain(text)));
    // Mounts are companions, not items.
    if (
      (category === "technologia" || category === "artefakt") &&
      !fields.Klasa?.includes("wierzchowiec")
    )
      built.push(builtItem(name, fields, text));
  }
  // What the shop sells comes first: it has a weight.
  const byName = new Map<string, CatalogItem>();
  for (const found of [...all, ...built]) {
    const key = foldText(found.name);
    if (!byName.has(key)) byName.set(key, found);
  }
  return [...byName.values()];
}

export const GEAR_CATALOG: readonly CatalogItem[] = readCatalog();
export const ALCHEMY_CATALOG = GEAR_CATALOG.filter((found) => found.alchemyId);

const MAX_SUGGESTIONS = 6;
const MIN_QUERY = 2;

/**
 * Handbook items for a written name, best first. Descriptions count only when no name fits: "mikstura życia" is
 * called "Mikstura Lecząca" in the handbook.
 */
export function suggestGear(name: string): CatalogItem[] {
  if (foldText(name).length < MIN_QUERY) return [];
  const byName = fuzzySearch(GEAR_CATALOG, name, (found) => [found.name]);
  const hits = byName.length
    ? byName
    : fuzzySearch(GEAR_CATALOG, name, (found) => [found.name, found.notes]);
  return hits.slice(0, MAX_SUGGESTIONS);
}

type Written = Pick<GearItem, "name" | "count" | "weight" | "notes">;

const words = (text: string) => splitWords(foldText(text)).join(" ");
/** "Butelka Feromonów (T)" → "(T)": a written name ends before a bracket, so this part lands in the notes. */
const bracketOf = (name: string) => / [([].*$/.exec(name)?.[0] ?? "";

/** The item whose whole name is written; the bracket may be left out when only one item fits then. */
export function namedItem(
  items: readonly CatalogItem[],
  { name, notes }: Pick<Written, "name" | "notes">,
): CatalogItem | undefined {
  const full = items.find((found) =>
    [words(name), words(`${name} ${notes}`)].includes(words(found.name)),
  );
  if (full) return full;
  const short = items.filter(
    (found) =>
      words(found.name.replace(bracketOf(found.name), "")) === words(name),
  );
  return short.length === 1 ? short[0] : undefined;
}

/** A plant or potion written by its whole name. It is always the handbook's, picked from the list or not. */
export const namedAlchemy = (written: Pick<Written, "name" | "notes">) =>
  namedItem(ALCHEMY_CATALOG, written);

/** The handbook item, with the quantity, weight and description the player wrote along ("2x Kostur +3 INT"). */
export function gearFromCatalog(
  found: CatalogItem,
  written: Omit<Written, "name">,
): GearItem {
  const bracket = words(bracketOf(found.name));
  const own = bracket && words(written.notes) === bracket ? "" : written.notes;
  return createGear({
    ...found,
    count: written.count,
    weight: written.weight || found.weight,
    // The text of an alchemy item is read from the handbook; the notes are the player's alone.
    notes: found.alchemyId
      ? own
      : [own, found.notes].filter(Boolean).join("\n"),
    // Otherwise the name would change the type as soon as the player clicks it.
    ...(inferGearType(found.name) === found.type ? {} : { typePicked: true }),
  });
}
