import { type } from "arktype";

// Magic ability or special power
export const abilitySchema = type({
  name: "string",
  type: "string", // e.g., "Zaklęcie", "Zdolność specjalna"
  description: "string",
  cost: "string", // Energy cost or other resource
  cooldown: "string", // Cooldown time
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
}

// Helper to create default abilities
export const createDefaultAbilities = (): Abilities => ({
  abilities: [],
  permanentBonuses: [],
});
