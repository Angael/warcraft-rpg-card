import type { Characteristic } from "@/types/enums";

export type SkillKey = `skill:${string}`;
export type UnifiedAlchemyRecipeCircle = 0 | 1 | 2 | 3;

export interface UnifiedPointsBonuses {
  triumfBaseline?: number;
  preparationPoints?: number;
  freeBasicPu?: number;
  generalPu?: number;
  // PU usable only for Alchemy book (prawa_mikstur) recipes.
  alchemyRecipePu?: number;
}

export interface UnifiedResourceMaxBonuses {
  health?: number;
  energy?: number;
  stamina?: number;
  preparationPoints?: number;
  destinyPoints?: number;
}

export interface UnifiedGrantEffects {
  statBonuses?: Partial<Record<Characteristic, number>>;
  resourceMaxBonuses?: UnifiedResourceMaxBonuses;
  armorBonus?: number;
  pointsBonuses?: UnifiedPointsBonuses;
}
