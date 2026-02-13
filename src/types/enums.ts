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
] as const

export type Race = typeof RACES[number]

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
] as const

export type Class = typeof CLASSES[number]

// Size categories
export const SIZES = [
  "Mały", // Small
  "Średni", // Medium
  "Duży", // Large
] as const

export type Size = typeof SIZES[number]

// Size modifiers for health calculation
export const SIZE_HEALTH_MODIFIERS: Record<Size, number> = {
  "Mały": -1,
  "Średni": 0,
  "Duży": 1,
}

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
] as const

export type Characteristic = typeof CHARACTERISTICS[number]

// Characteristic full names
export const CHARACTERISTIC_NAMES: Record<Characteristic, string> = {
  "WS": "Walka Wręcz",
  "BS": "Strzelnictwo",
  "STR": "Siła",
  "AGY": "Zręczność",
  "STA": "Żywotność",
  "INT": "Inteligencja",
  "SPT": "Duch",
  "PER": "Percepcja",
  "CHA": "Charyzma",
}
