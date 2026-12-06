/** Shared sheet enums and guards for handbook character identities. */
import type { AbilityTextIndex } from "@wrpg/handbook";
import TEXT_INDEX from "@wrpg/handbook/ability-text.json";

export const CHARACTER_IDENTITIES: AbilityTextIndex["identities"] =
  TEXT_INDEX.identities as AbilityTextIndex["identities"];

// Races from WoW RPG
export const RACES = [
  "Człowiek", // Human
  "Krasnolud", // Dwarf
  "Gnom", // Gnome
  "Nocny Elf", // Night Elf
  "Draenei",
  "Worgen",
  "Ork", // Orc
  "Goblin",
  "Tauren",
  "Troll",
  "Nieumarły", // Undead
  "Elf Krwi", // Blood Elf
  "Pandaren",
] as const;

export type Race = (typeof RACES)[number];

export type RaceId = `race:${string}`;

// Classes
export const CLASSES = [
  "Wojownik", // Warrior
  "Paladyn", // Paladin
  "Łowca", // Hunter
  "Łotrzyk", // Rogue
  "Kapłan", // Priest
  "Szaman", // Shaman
  "Mag", // Mage
  "Czarnoksiężnik", // Warlock
  "Mnich", // Monk
  "Druid",
  "Łowca Demonów", // Demon Hunter
  "Rycerz Śmierci", // Death Knight
  "Majster", // Tinker
] as const;

export type Class = (typeof CLASSES)[number];

export type ClassId = `class:${string}`;

export type ClassPathId = `classPath:${string}`;

export type OriginId = `origin:${string}`;

export const ABILITY_SCHOOL_ID = {
  chodzacy_po_wietrze: "chodzacy_po_wietrze",
  cien: "cien",
  cierpienie: "cierpienie",
  czarna_ksiega_smierci: "czarna_ksiega_smierci",
  demonologia: "demonologia",
  dyscyplina: "dyscyplina",
  dzikosc: "dzikosc",
  furia: "furia",
  gorzelnik: "gorzelnik",
  harmonia_zywiolow: "harmonia_zywiolow",
  ksiega_dominacji: "ksiega_dominacji",
  ksiega_harpunnika: "ksiega_harpunnika",
  ksiega_kosmosu: "ksiega_kosmosu",
  ksiega_krwi: "ksiega_krwi",
  ksiega_magii_chaosu: "ksiega_magii_chaosu",
  ksiega_manewrow_jezdzieckich: "ksiega_manewrow_jezdzieckich",
  ksiega_mocy_tajemnych: "ksiega_mocy_tajemnych",
  ksiega_moczarow: "ksiega_moczarow",
  ksiega_mrozu: "ksiega_mrozu",
  ksiega_ognia: "ksiega_ognia",
  ksiega_paktow: "ksiega_paktow",
  ksiega_pojedynkow: "ksiega_pojedynkow",
  ksiega_tarczownika: "ksiega_tarczownika",
  ksiega_technologii: "ksiega_technologii",
  ksiega_zaklinania: "ksiega_zaklinania",
  ksiega_zmierzchu: "ksiega_zmierzchu",
  magia_uniwersalna: "magia_uniwersalna",
  mistrzostwo_cieni: "mistrzostwo_cieni",
  ochrona: "ochrona",
  odnowienie: "odnowienie",
  ogien: "ogien",
  orez: "orez",
  pomsta: "pomsta",
  powietrze: "powietrze",
  poziom_20: "poziom_20",
  prawa_inskrypcji: "prawa_inskrypcji",
  prawa_mikstur: "prawa_mikstur",
  protekcja: "protekcja",
  przetrwanie: "przetrwanie",
  rownowaga: "rownowaga",
  strzelectwo: "strzelectwo",
  swiatlo: "swiatlo",
  tkanie_mgiel: "tkanie_mgiel",
  walka: "walka",
  wielka_ksiega_grzybow: "wielka_ksiega_grzybow",
  wladza_nad_zwierzetami: "wladza_nad_zwierzetami",
  woda: "woda",
  wzmocnienia_przedmiotow_kleryka_kuzni:
    "wzmocnienia_przedmiotow_kleryka_kuzni",
  zabojstwo: "zabojstwo",
  zakazana_ksiega_nekromancji: "zakazana_ksiega_nekromancji",
  ziemia: "ziemia",
  zniszczenie: "zniszczenie",
  fortyfikacja: "fortyfikacja",
  inzynieria_ogolna: "inzynieria_ogolna",
  rozbiorka: "rozbiorka",
  wsparcie: "wsparcie",
} as const;

export type AbilitySchoolId =
  (typeof ABILITY_SCHOOL_ID)[keyof typeof ABILITY_SCHOOL_ID];

const ABILITY_SCHOOL_ID_SET = new Set<string>(Object.values(ABILITY_SCHOOL_ID));

export const isRaceId = (value: string): value is RaceId =>
  value.startsWith("race:") && CHARACTER_IDENTITIES[value]?.kind === "race";

export const isClassId = (value: string): value is ClassId =>
  value.startsWith("class:") && CHARACTER_IDENTITIES[value]?.kind === "class";

export const isClassPathId = (value: string): value is ClassPathId =>
  value.startsWith("classPath:") &&
  CHARACTER_IDENTITIES[value]?.kind === "classPath";

export const isOriginId = (value: string): value is OriginId =>
  value.startsWith("origin:") && CHARACTER_IDENTITIES[value]?.kind === "origin";

export const isAbilitySchoolId = (value: string): value is AbilitySchoolId =>
  ABILITY_SCHOOL_ID_SET.has(value);

// Size categories
export const SIZES = [
  "Mały", // Small
  "Średni", // Medium
  "Duży", // Large
] as const;

export type Size = (typeof SIZES)[number];

// Size modifiers for health calculation
export const SIZE_HEALTH_MODIFIERS: Record<Size, number> = {
  Mały: 8,
  Średni: 10,
  Duży: 12,
};

// Characteristics (9 core stats)
export const CHARACTERISTICS = [
  "WS",
  "BS",
  "STR",
  "AGY",
  "STA",
  "INT",
  "SPT",
  "PER",
  "CHA",
] as const;

export type Characteristic = (typeof CHARACTERISTICS)[number];

// Characteristic full names
export const CHARACTERISTIC_NAMES: Record<Characteristic, string> = {
  WS: "Walka Wręcz",
  BS: "Strzelnictwo",
  STR: "Siła",
  AGY: "Zręczność",
  STA: "Żywotność",
  INT: "Inteligencja",
  SPT: "Duch",
  PER: "Percepcja",
  CHA: "Charyzma",
};
