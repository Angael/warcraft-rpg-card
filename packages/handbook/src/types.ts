/**
 * Handbook entry types — the typed representation of the Warcraft RPG 10.1.0 handbook.
 * Source of truth for the wiki (apps/web/src/wiki).
 *
 * Design rules (these are what extraction agents follow):
 * - Lossless first: every entry keeps `text` = the verbatim source text of that entry
 *   (Polish, original wording, original numbers). Structured fields are a *convenience
 *   copy* of facts already present in `text`; never put information only in a field.
 * - Flat list of entries linked by `parentId`. No deep nesting; easy for search & links.
 * - IDs are deterministic: `<kind>:<slug path>` built with `slugify` (see ./slug.ts).
 * - Unknown/unclear values stay as strings. Never invent numbers.
 */

import type { RequirementRule } from "./requirements.ts";

/** Page number in the PDF (1-based, as printed "Strona | N"). */
export type Page = number;
/** Stable entry id (`kind:slug…`); persisted in saves, never renamed. */
export type EntryId = string;

/** An illustration extracted from a source handbook page. */
export interface HandbookImage {
  /** Root-relative public asset URL. */
  src: `/wiki/images/${string}.avif`;
  /** 1-based PDF page containing the illustration. */
  page: Page;
  /** Intrinsic pixel size, so pages can reserve space before the file loads. */
  width: number;
  height: number;
}

export type EntryKind =
  /** Prose rule section/subsection (core rules, mechanics, creation, development, sleep, heroic mode...). */
  | "rule"
  /** Keyword / glossary term (SŁOWA KLUCZOWE, status effects, damage types, action types). */
  | "keyword"
  | "race"
  /** Race origin/subrace (e.g. Ludzie → Upadłe Królestwa). parentId = race id. */
  | "origin"
  | "class"
  /** Class path (ŚCIEŻKI ...). parentId = class id. */
  | "classPath"
  /** One "Poziom N" block of a class path. parentId = classPath id. */
  | "pathLevel"
  /** One selectable or granted option inside a pathLevel. parentId = pathLevel id. */
  | "pathOption"
  | "skill"
  /** Ability school / book (e.g. ORĘŻ, KSIĘGA MROZU, CZARNA KSIĘGA ŚMIERCI). parentId = class id when class-bound. */
  | "abilitySchool"
  /** A single ability. parentId = abilitySchool id (or talent / pathOption id when granted there). */
  | "ability"
  /** Talent tier block (TALENTY X, POZIOM 5/10/15/20...). parentId = class id. */
  | "talentTier"
  /** One talent option inside a tier. parentId = talentTier id. */
  | "talent"
  /** Stat block of a creature (companion, summon, elemental, demon, construct, bestiary). */
  | "creature"
  /** Any table (armor values, items, madness, mounts, inflation, ...). */
  | "table"
  /** Single item (weapon, armor piece, gear, mount, consumable) when listed individually. */
  | "item"
  /** Craftable recipe: potion, cooking recipe, engineering project, inscription scroll, enchantment, ritual. */
  | "recipe"
  /** Alchemy/cooking ingredient or herb. */
  | "ingredient"
  /** Supplement / misc section that fits nothing above (keep text verbatim). */
  | "supplement";

export interface HandbookEntryBase {
  /** Deterministic id: `${kind}:${slug path}`. Unique across the whole handbook. */
  id: string;
  kind: EntryKind;
  /** Display name exactly as in the handbook (keep Polish diacritics). */
  name: string;
  /** First page the entry appears on. */
  page: Page;
  /** Last page if the entry spans pages; omit when same as `page`. */
  pageEnd?: Page;
  /** Illustrations belonging to this entry, in source order. */
  images?: HandbookImage[];
  /** Parent entry id (hierarchy). */
  parentId?: string;
  /**
   * Verbatim source text of this entry, without the heading line itself and without
   * text that belongs to child entries. Join wrapped lines; keep paragraphs with "\n\n"
   * and list items with "\n- ". Do not translate, summarize, or fix typos.
   */
  text: string;
  /** Ids of other entries this text explicitly mentions (abilities, skills, keywords...). Optional, best-effort. */
  refs?: string[];
  /** Free tags for filtering, e.g. ["passive"], ["fear"], ["warrior"]. Optional. */
  tags?: string[];
  /**
   * Hidden search synonyms (Polish, lowercase), never rendered: what a player might type to find this
   * entry, e.g. ["sklep", "cennik", "miecz"] on a weapon price table. Optional.
   */
  aliases?: string[];
  /**
   * Quest abilities/talents/path options ("Zadanie (!): … Nagroda (?): …"): verbatim task and reward,
   * removed from `text` (which may then be empty).
   */
  quest?: { task: string; reward: string };
  /**
   * Requirement/restriction notes verbatim without the "Wymagania:" label (e.g. "Poziom 5",
   * "zdolność „Teleportacja”"), removed from `text`. Used by abilities, talents, path options,
   * items and recipes.
   */
  requirements?: string[];
  /** Generated purchase rules, one result (or null) per verbatim note. */
  requirementRules?: (RequirementRule[] | null)[];
  /** PU cost ("[N PU]" → N, "[Brak kosztu PU]" → 0), removed from `text`. */
  puCost?: number;
  /** Creatures this ability, talent or path option calls to the character's side. Hand-curated. */
  summons?: AbilitySummon[];
}

/** One phrase of the text that calls creatures ("3 Sadzonki"); the sheet makes it a button. */
export interface AbilitySummon {
  /** The words as printed in `text` or `quest.reward` (links stripped); their first occurrence counts. */
  text: string;
  /** `creature:` ids. More than one: the player picks which comes. */
  creatures: string[];
  /** How many come at once, or the dice for it ("1d4"). Omitted: 1. */
  count?: number | string;
  /** Character levels from which one more comes. */
  moreAtLevels?: number[];
}

/**
 * Pool an ability cost is paid from. Ids are engine-facing English, stable once published; the
 * handbook term each maps to is listed in FORMAT.md › Mechanics.
 */
export const RESOURCE_IDS = [
  "energy",
  "rage",
  "stamina",
  "health",
  "preparation",
  "triumph",
  "runicPower",
  "vengeance",
  "scrap",
  "soulShard",
  "comboPoints",
  "patronFavor",
  "cosmicPower",
  "voltage",
  "agilityCharge",
] as const;
export type ResourceId = (typeof RESOURCE_IDS)[number];

/**
 * Character characteristics (cechy). `STA` is the stamina characteristic ("+2 STA", "1d8+1/10 STA"),
 * not the stamina resource (`ResourceId` "stamina", Kondycja).
 */
export const CHARACTERISTICS = [
  "STR",
  "AGY",
  "STA",
  "INT",
  "SPT",
  "CHA",
  "PER",
] as const;
export type Characteristic = (typeof CHARACTERISTICS)[number];
export type TimeUnit = "turn" | "minute" | "hour" | "day";

export interface ResourceCost {
  resource: ResourceId;
  amount: number;
}

/** "Można użyć raz na 4 tury" → { every: 4, unit: "turn" }. */
export interface Cooldown {
  every: number;
  unit: TimeUnit;
}

export type CastTime = { free: true } | { turns: number } | { minutes: number };

/**
 * Engine-readable cost, range, cast time and cooldown. As `mechanics` it is generated from `fields`
 * and `text` by scripts/fill-mechanics.ts (parser: src/mechanics.ts) and must equal the parser output;
 * a key is omitted when its source value doesn't fit the parser. As `mechanicsCurated` it is hand
 * data that wins per key over `mechanics` (see `effectiveMechanics`; `null` removes a key) and is never
 * touched by the fill.
 */
export interface AbilityMechanics {
  /** [] = free ("brak", "darmowe"). */
  cost?: ResourceCost[];
  /** Units (j.). With `scale`: base + add per full `per` points of the characteristic. */
  range?: {
    base: number;
    scale?: { characteristic: Characteristic; add: number; per: number };
  };
  castTime?: CastTime;
  cooldown?: Cooldown;
}

/** Hand-curated overlay: a value wins over the generated key, `null` removes a wrong generated key. */
export type CuratedMechanics = {
  [K in keyof AbilityMechanics]?: AbilityMechanics[K] | null;
};

/** "Label: value" lines from an entry, verbatim (e.g. { "Typ": "natychmiastowe", "Zasięg": "10" }). */
export type LabeledFields = Record<string, string>;

export interface RuleEntry extends HandbookEntryBase {
  kind: "rule" | "keyword" | "supplement";
  /**
   * Sub-heading inside the parent section, e.g. "Główne (decydujące o rodzaju akcji)" for ability keywords.
   * Use this instead of an empty grouping entry; "(…)" is shown as the group's description.
   */
  group?: string;
}

export interface RaceEntry extends HandbookEntryBase {
  kind: "race" | "origin";
  /** Labeled facts verbatim: size, base stats, bonuses, languages, etc. */
  fields?: LabeledFields;
}

export interface ClassEntry extends HandbookEntryBase {
  kind: "class";
  /** e.g. { "Dostępny typ pancerza": "tkanina, skóra" , "Zasób": "Gniew" } */
  fields?: LabeledFields;
  /**
   * Class crest printed under the class heading that opens its ability-school chapter: it stands for the
   * whole group of the class's schools, not for the first school after it. Not part of `images`.
   */
  emblem?: HandbookImage;
}

export interface ClassPathEntry extends HandbookEntryBase {
  kind: "classPath";
  classId: string;
}

export interface PathLevelEntry extends HandbookEntryBase {
  kind: "pathLevel";
  classPathId: string;
  level: number;
  /** "Wybierz N z poniższych" → N. Omit when everything listed is granted. */
  choose?: number;
}

export interface PathOptionEntry extends HandbookEntryBase {
  kind: "pathOption";
  classPathId: string;
  level: number;
  /** Same convention as AbilityEntry (normalized: bare lowercase word, no parentheses). */
  activation?: string;
  /** "Label: value" facts when the option is itself an active ability (Typ, Koszt, Szansa, ...). */
  fields?: LabeledFields;
  /** Generated, see AbilityMechanics. */
  mechanics?: AbilityMechanics;
  /** Hand-curated, wins per key over `mechanics`. */
  mechanicsCurated?: CuratedMechanics;
}

export interface SkillEntry extends HandbookEntryBase {
  kind: "skill";
  category: "basic" | "battle" | "advanced";
  /** Characteristic abbreviations from the heading, e.g. ["INT", "CHA"]. */
  characteristics: string[];
  /** Per-rank effect text when the handbook lists ranks ("Poziom 1:", "Ranga 2"...). */
  ranks?: { rank: number; text: string; bonus?: number }[];
}

export interface AbilitySchoolEntry extends HandbookEntryBase {
  kind: "abilitySchool";
  /** Owning class id if the school belongs to a class section, else omit (advanced books). */
  classId?: string;
  /** Book notes printed under a "KRĄG N" header (unlock rules etc.), keyed by circle number. */
  circleNotes?: Partial<Record<"1" | "2" | "3", string>>;
}

export interface AbilityEntry extends HandbookEntryBase {
  puDiscount?: { boughtId: EntryId; amount: number };
  kind: "ability";
  /** Existing save key for the perk unlocked by completing a Herbalizm quest. */
  alchemyPerkId?: `alchemy:perk:${string}`;
  /** Circle from "KRĄG I/II/III" headers → 1/2/3. Omit if none. */
  circle?: number;
  /** Normalized marker: "aktywna" | "pasywna" | "zadanie" | other, bare lowercase word without parentheses. */
  activation?: string;
  /** "Label: value" lines (Typ, Czas rzucania, Wartość, Koszt, Zasięg, Szansa, Czas trwania, Odnowienie...). */
  fields?: LabeledFields;
  /** Generated, see AbilityMechanics. */
  mechanics?: AbilityMechanics;
  /** Hand-curated, wins per key over `mechanics`. */
  mechanicsCurated?: CuratedMechanics;
  /**
   * Hand-curated minimum character level when `requirements` states one ("poziom 15"). The prose
   * requirement stays; `circle` is not a level.
   */
  minLevel?: number;
}

export interface TalentTierEntry extends HandbookEntryBase {
  kind: "talentTier";
  classId: string;
  level: number;
}

export interface TalentEntry extends HandbookEntryBase {
  kind: "talent";
  classId: string;
  level: number;
  /** Normalized: bare lowercase word ("aktywna", "pasywna"), no parentheses. */
  activation?: string;
  /** "Label: value" facts when the talent is an active ability (e.g. "[Typ: strzał; Koszt: 3 Energii]"). */
  fields?: LabeledFields;
  /** Generated, see AbilityMechanics. */
  mechanics?: AbilityMechanics;
  /** Hand-curated, wins per key over `mechanics`. */
  mechanicsCurated?: CuratedMechanics;
}

export interface CreatureEntry extends HandbookEntryBase {
  kind: "creature";
  /** Section it belongs to, verbatim (e.g. "ŻYWIOŁAKI", "DEMONY", "ROZDZIAŁ I: BESTIE"). */
  group?: string;
  /**
   * The printed stat block heading ("Wierzchowiec Bojowy (Duży)") when several blocks share one and the
   * creature is named by its example instead ("Koń bitewny").
   */
  type?: string;
  /** e.g. "średnia", "duża", "ogromna (4x4 j.)" verbatim. */
  size?: string;
  /** Stat lines verbatim: { "Życie": "11", "Pancerz": "2", "WS": "30", ... }. */
  stats?: LabeledFields;
  /** Named attacks/abilities of the creature: verbatim text plus their bracketed stat line as `fields`. */
  actions?: {
    name: string;
    text: string;
    activation?: string;
    fields?: LabeledFields;
  }[];
}

export interface TableEntry extends HandbookEntryBase {
  kind: "table";
  columns: string[];
  /** Each row has exactly columns.length cells; empty cell = "". */
  rows: string[][];
}

export interface ItemEntry extends HandbookEntryBase {
  kind: "item";
  /** e.g. "broń miotana", "pancerz płytowy", "wierzchowiec", "żywność". */
  category?: string;
  fields?: LabeledFields;
}

export type AlchemyRecipeInput = { amount: number } & (
  | { ingredientId: `ingredient:${string}`; recipeId?: never }
  | { recipeId: `recipe:${string}`; ingredientId?: never }
);

export interface AlchemyRecipeData {
  /** 0 is the table of specific potions. */
  circle: 0 | 1 | 2 | 3;
  imageSrc: `/potions/${string}.webp`;
  ingredients: AlchemyRecipeInput[];
  /** Other complete lists that can each replace ingredients. */
  alternativeIngredients?: AlchemyRecipeInput[][];
  /** An exception to the standard potion weight of 0.25. */
  weight?: number;
}

export interface AlchemyIngredientData {
  commonness: number;
  imageSrc: `/ingredients/${string}.webp`;
  whereToFind?: string[];
  harvestChecks?: string[];
}

export interface RecipeEntry extends HandbookEntryBase {
  kind: "recipe";
  /** e.g. "mikstura", "gotowanie", "projekt", "zwój", "zaklęcie przedmiotu", "rytuał". */
  category?: string;
  /** Ingredients verbatim, e.g. ["1x Płatki Marzeń", "2x Sine Ziele"]. */
  ingredients?: string[];
  /** Alternative complete ingredient lists. Use instead of ingredients when any one list suffices. */
  ingredientVariants?: string[][];
  fields?: LabeledFields;
  /** Structured inputs and sheet metadata for potions. */
  alchemy?: AlchemyRecipeData;
}

export interface IngredientEntry extends HandbookEntryBase {
  kind: "ingredient";
  fields?: LabeledFields;
  /** Sheet metadata for the plants in the alchemy tables. */
  alchemy?: AlchemyIngredientData;
}

export type HandbookEntry =
  | RuleEntry
  | RaceEntry
  | ClassEntry
  | ClassPathEntry
  | PathLevelEntry
  | PathOptionEntry
  | SkillEntry
  | AbilitySchoolEntry
  | AbilityEntry
  | TalentTierEntry
  | TalentEntry
  | CreatureEntry
  | TableEntry
  | ItemEntry
  | RecipeEntry
  | IngredientEntry;
