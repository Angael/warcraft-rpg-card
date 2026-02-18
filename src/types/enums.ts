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

export const RACE_ID = {
  ludzie: "ludzie",
  krasnoludy: "krasnoludy",
  gnomy: "gnomy",
  krolestwo_gilneas: "krolestwo_gilneas",
  draenei: "draenei",
  nocne_elfy: "nocne_elfy",
  wysokie_elfy: "wysokie_elfy",
  orkowie: "orkowie",
  taureni: "taureni",
  ogry: "ogry",
  plemiona_trolli: "plemiona_trolli",
  plemie_mrocznej_wloczni: "plemie_mrocznej_wloczni",
  gobliny: "gobliny",
  nieumarli: "nieumarli",
  pandareni: "pandareni",
  tuskarrowie: "tuskarrowie",
  tortollanie: "tortollanie",
  sethrakowie: "sethrakowie",
  trolle_zandalari: "trolle_zandalari",
  arakkoa: "arakkoa",
  aqir: "aqir",
  mogu: "mogu",
  tol_vir: "tol_vir",
  murloki: "murloki",
  nagi: "nagi",
  jinyu: "jinyu",
  hozeni: "hozeni",
  furbolgi: "furbolgi",
  smoczy_sluzebnicy: "smoczy_sluzebnicy",
  vrykule: "vrykule",
  centaury: "centaury",
  kolcobestie: "kolcobestie",
  gnolle: "gnolle",
  koboldy: "koboldy",
  eteryczni: "eteryczni",
  vulpera: "vulpera",
} as const;

export type RaceId = (typeof RACE_ID)[keyof typeof RACE_ID];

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
] as const;

export type Class = (typeof CLASSES)[number];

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
