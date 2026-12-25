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
  /** Handbook creature (`creature:…`); absent for a player's own one. */
  creatureId?: string;
  /** The mount an undead mount was raised from (its numbers build on it). */
  baseCreatureId?: string;
  /** Own name; empty shows the handbook's. */
  name: string;
  /** Current Życie; null means full. */
  health: number | null;
  /** Summoned or taken along; the others wait in the stable. */
  active: boolean;
  /** Barding worn (handbook item id). */
  armorId?: string;
  /** The player's notes. What it carries is in the gear list (`GearItem.carriedBy`). */
  note: string;
  /** The player's own stat block; absent uses the handbook's. */
  block?: CompanionBlock;
}

/** Numbers of the stat block a bonus can change; the heaviest barding is not one. */
export type CompanionBonusTarget =
  | Exclude<CompanionStatKey, "attack" | "heaviestArmor">
  | "attackChance"
  | "attackDamage"
  | Characteristic;

/**
 * A named bonus the player keeps by hand (a path's ability, a spell, the GM's gift), added to the stat block
 * while it is switched on. The block itself never changes.
 */
export interface CompanionBonus {
  id: string;
  name: string;
  active: boolean;
  /** One companion's id, or a kind: everyone of it, also those added later. */
  scope: { companionId: string } | { kind: CompanionKind };
  /** Signed whole numbers ("+5", "-2"); damage may hold dice ("+1d4"). */
  changes: Partial<Record<CompanionBonusTarget, string>>;
  /** What it gives beyond the numbers of the card. */
  text: string;
}
