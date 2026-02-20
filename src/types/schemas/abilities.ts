import type { AbilitySchoolId } from "@/types/enums";
import { type } from "arktype";

export const grantedBySchema = type({
  kind: "'race' | 'origin' | 'class' | 'pathDecision' | 'talentDecision'",
  id: "string",
});

export type GrantedBy = typeof grantedBySchema.infer;

// Magic ability or special power
export const abilitySchema = type({
  abilityId: "string?",
  name: "string?",
  description: "string?",
  isPassive: "boolean?",
  puCost: "number>=0?",
  grantedBy: grantedBySchema.optional(),
  hasHelperNote: "boolean?",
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
  unlockedClassAbilitySchools: AbilitySchoolId[];
  unlockedClassAbilityCircles: Partial<Record<AbilitySchoolId, number>>;
}

// Helper to create default abilities
export const createDefaultAbilities = (): Abilities => ({
  abilities: [],
  permanentBonuses: [],
  bumBonusFromEquipment: 0,
  unlockedClassAbilitySchools: [],
  unlockedClassAbilityCircles: {},
});
