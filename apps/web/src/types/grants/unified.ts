export type SkillKey = `skill:${string}`;
export type UnifiedAlchemyRecipeCircle = 0 | 1 | 2 | 3;

export interface UnifiedResourceMaxBonuses {
  health?: number;
  energy?: number;
  stamina?: number;
  preparationPoints?: number;
  destinyPoints?: number;
}
