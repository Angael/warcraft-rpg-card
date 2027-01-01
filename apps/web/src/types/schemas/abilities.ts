/**
 * An owned ability. A catalog ability (`abilityId`) is never overridden: its
 * name, text and cost come from the rules (and the engine's path changes).
 * A player's or GM's change to it lives in `helperNote`, shown next to the
 * rule text. Only a custom ability (no `abilityId`) stores its own name,
 * description, type and cost.
 */
export interface Ability {
  abilityId?: string;
  name?: string;
  description?: string;
  isPassive?: boolean;
  puCost?: number;
  bought?: boolean;
  /** The character's level when it was bought, for its "Awanse". Absent in purchases from before it was kept. */
  takenAtLevel?: number;
  grantedBySourceIds?: string[];
  /** The player's note on this ability (GM changes, reminders). Persisted key. */
  helperNote?: string;
  /** Starred by the player: first in the battle view. */
  favorite?: boolean;
}

// Permanent bonus (from items, blessings, etc.)
export interface PermanentBonus {
  name: string;
  description: string;
  effect: string;
}

// Abilities container
export interface Abilities {
  abilities: Ability[];
  permanentBonuses: PermanentBonus[];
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
  unlockedClassAbilitySchools: [],
  unlockedClassAbilityCircles: {},
});
