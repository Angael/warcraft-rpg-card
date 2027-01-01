import type { Characteristic } from "./enums";

/** What a companion is to the character: ridden, or called to help. */
export type CompanionKind = "mount" | "summon";

export const COMPANION_STAT_KEYS = [
  "health",
  "armor",
  "move",
  "charge",
  "run",
  "attack",
  "dodge",
  "parry",
  "endurance",
  "focus",
  "perception",
  "stealth",
  "courage",
  "reactions",
  "stamina",
  "capacity",
  "heaviestArmor",
] as const;
export type CompanionStatKey = (typeof COMPANION_STAT_KEYS)[number];

export interface CompanionAbility {
  name: string;
  text: string;
}

/**
 * A creature's stat block as text: a plain number ("45") or a formula with the
 * owner's values ("20+1/2 SPT"). Missing keys are values the creature lacks.
 */
export interface CompanionBlock {
  type: string;
  size: string;
  stats: Partial<Record<CompanionStatKey, string>>;
  characteristics: Partial<Record<Characteristic, string>>;
  abilities: CompanionAbility[];
}

/** A mount, summoned creature or pet kept on the character sheet. */
export interface Companion {
  id: string;
  kind: CompanionKind;
  /** Handbook creature (`creature:…`), or the ability that puts up a thing without a stat block (handbook › standing.ts); absent for a player's own one. */
  creatureId?: string;
  /** The ability that called it: its card shows it while it is there. */
  calledBy?: string;
  /** The mount an undead mount was raised from (its numbers build on it). */
  baseCreatureId?: string;
  /** Own name; empty shows the handbook's. */
  name: string;
  /** Current Życie; null means full. */
  health: number | null;
  /** False when the player hid it. */
  active: boolean;
  /** Barding worn (handbook item id). */
  armorId?: string;
  /** The player's notes. What it carries is in the gear list (`GearItem.carriedBy`). */
  note: string;
  /** The stat block of the player's own creature; absent uses the handbook's. */
  block?: CompanionBlock;
  /** What a path, a spell or the GM changes in the numbers above; the block itself stays as it was. */
  modifications?: CompanionModifications;
}

/** Numbers of the stat block that can be modified; the heaviest barding is not one. */
export type ModifiedStat =
  | Exclude<CompanionStatKey, "attack" | "heaviestArmor">
  | "attackChance"
  | "attackDamage"
  | Characteristic;

export interface CompanionModifications {
  /** "+5" and "-2" change the value, "35" replaces it; damage may hold dice ("+1d4", "1d6+2"). */
  changes: Partial<Record<ModifiedStat, string>>;
  /** The whole list of „Cechy i zdolności” once the player changed it. */
  abilities?: CompanionAbility[];
}
