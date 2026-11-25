/**
 * Why: validate brewing inputs and compute alchemy recipe ingredient requirements.
 * Use in: alchemy UI and store actions before brewing recipes.
 * Keep out: persistence, notifications, and component state.
 */
import {
  ALCHEMY_INGREDIENTS_BY_ID,
  ALCHEMY_RECIPES_BY_ID,
} from "@/data/alchemy";
import type { CharacterAlchemyState } from "@/types/alchemy";

export interface BrewValidationResult {
  ok: boolean;
  missing: Array<{ ingredientId: string; required: number; available: number }>;
}

export const normalizeStockValue = (value: unknown): number => {
  if (typeof value !== "number" || !Number.isFinite(value)) return 0;
  return Math.max(0, Math.floor(value));
};

export const getIngredientWeight = (ingredientId: string): number => {
  if (ALCHEMY_RECIPES_BY_ID[ingredientId]) return getPotionWeight(ingredientId);
  const ingredient = ALCHEMY_INGREDIENTS_BY_ID[ingredientId];
  if (!ingredient) return 0.05;
  return 0.05;
};

export const getPotionWeight = (recipeId: string): number => {
  const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
  return recipe?.weight ?? 0.25;
};

export const validateBrewIngredients = (
  alchemy: CharacterAlchemyState,
  recipeId: string,
  quantity: number,
): BrewValidationResult => {
  const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
  if (!recipe) {
    return {
      ok: false,
      missing: [{ ingredientId: "unknown", required: 1, available: 0 }],
    };
  }

  const normalizedQty = Math.max(1, Math.floor(quantity));
  const missing = recipe.ingredients
    .map((entry) => {
      const required = entry.amount * normalizedQty;
      const isPotionInput = Boolean(ALCHEMY_RECIPES_BY_ID[entry.ingredientId]);
      const available = isPotionInput
        ? normalizeStockValue(
            alchemy.brewedPotionStockByRecipeId[entry.ingredientId],
          )
        : normalizeStockValue(alchemy.ingredientStockById[entry.ingredientId]);
      return {
        ingredientId: entry.ingredientId,
        required,
        available,
      };
    })
    .filter((entry) => entry.available < entry.required);

  return {
    ok: missing.length === 0,
    missing,
  };
};
