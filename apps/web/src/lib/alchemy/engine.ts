/**
 * Why: whether the character has what a recipe takes.
 * Use in: the store, before brewing.
 * Keep out: persistence, notifications, and component state.
 */
import { ALCHEMY_RECIPES_BY_ID } from "@/domain/alchemy/handbookAlchemy";
import { alchemyStock } from "@/domain/character/alchemyStock";
import type { GearItem } from "@/types/schemas";

export interface BrewValidationResult {
  ok: boolean;
  missing: Array<{ ingredientId: string; required: number; available: number }>;
}

export const validateBrewIngredients = (
  gear: readonly GearItem[],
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
    .map(({ ingredientId, amount }) => ({
      ingredientId,
      required: amount * normalizedQty,
      available: alchemyStock(gear, ingredientId).carried,
    }))
    .filter((entry) => entry.available < entry.required);

  return {
    ok: missing.length === 0,
    missing,
  };
};
