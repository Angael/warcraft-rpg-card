import { type } from "arktype";

/**
 * An owned ability. A catalog ability (`abilityId`) is never overridden: its
 * name, text and cost come from the rules (and the engine's path changes).
 * A player's or GM's change to it lives in `helperNote`, shown next to the
 * rule text. Only a custom ability (no `abilityId`) stores its own name,
 * description, type and cost.
 */
export const abilitySchema = type({
  abilityId: "string?",
  name: "string?",
  description: "string?",
  isPassive: "boolean?",
  puCost: "number>=0?",
  bought: "boolean?",
  grantedBySourceIds: "string[]?",
  /** The player's note on this ability (GM changes, reminders). Persisted key. */
  helperNote: "string?",
});

export type Ability = typeof abilitySchema.infer;

// Permanent bonus (from items, blessings, etc.)
export const permanentBonusSchema = type({
  name: "string",
  description: "string",
  effect: "string",
});

export type PermanentBonus = typeof permanentBonusSchema.infer;

// Abilities container
export interface Abilities {
  abilities: Ability[];
  permanentBonuses: PermanentBonus[];
  bumBonusFromEquipment: number;
  /** Books the engine opened (handbook `abilitySchool:` ids). */
  unlockedClassAbilitySchools: `abilitySchool:${string}`[];
  /** Highest circle per book above the default (handbook ids). */
  unlockedClassAbilityCircles: Partial<
    Record<`abilitySchool:${string}`, number>
  >;
}

// Helper to create default abilities
export const createDefaultAbilities = (): Abilities => ({
  abilities: [],
  permanentBonuses: [],
  bumBonusFromEquipment: 0,
  unlockedClassAbilitySchools: [],
  unlockedClassAbilityCircles: {},
});
