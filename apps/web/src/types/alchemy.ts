export interface AlchemyIngredientDefinition {
  id: string;
  name: string;
  imageSrc: string;
  commonness: number;
  whereToFind?: string[];
  sourceExcerpt: string;
  harvestChecks?: string[];
}

export interface AlchemyRecipeDefinition {
  id: string;
  name: string;
  imageSrc: string;
  circle: 0 | 1 | 2 | 3;
  puCost: number;
  ingredients: Array<{ ingredientId: string; amount: number }>;
  effect: string;
  weight: number;
}

export interface AlchemyQuestDefinition {
  id: string;
  name: string;
  requirementText: string;
  rewardText: string;
}

export interface CharacterAlchemyState {
  knownRecipeIds: string[];
  completedQuestIds: string[];
  ingredientStockById: Record<string, number>;
  brewedPotionStockByRecipeId: Record<string, number>;
  herbalismPrepSpentTotal: number;
  alchemyPreparationPoints: number;
  /** Historical save field. Quest rewards are derived from completedQuestIds. */
  unlockedPerkIds: string[];
}

export const createDefaultCharacterAlchemyState =
  (): CharacterAlchemyState => ({
    knownRecipeIds: [],
    completedQuestIds: [],
    ingredientStockById: {},
    brewedPotionStockByRecipeId: {},
    herbalismPrepSpentTotal: 0,
    alchemyPreparationPoints: 0,
    unlockedPerkIds: [],
  });
