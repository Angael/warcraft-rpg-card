/**
 * Why: a recipe's ingredients with their names and how many the character has (a potion can be an ingredient too, so both stocks count).
 * Use in: RecipeCard, AlchemyBrewDialog.
 * Keep out: brewing (the store does it).
 */
import {
  ALCHEMY_INGREDIENTS_BY_ID,
  ALCHEMY_RECIPES_BY_ID,
} from "@/domain/alchemy/handbookAlchemy";
import type {
  AlchemyRecipeDefinition,
  CharacterAlchemyState,
} from "@/types/alchemy";

export const recipeIngredients = (
  recipe: AlchemyRecipeDefinition,
  alchemy: CharacterAlchemyState,
) =>
  recipe.ingredients.map(({ ingredientId: id, amount }) => ({
    id,
    amount,
    name:
      ALCHEMY_INGREDIENTS_BY_ID[id]?.name ??
      ALCHEMY_RECIPES_BY_ID[id]?.name ??
      id,
    available:
      alchemy.ingredientStockById[id] ??
      alchemy.brewedPotionStockByRecipeId[id] ??
      0,
  }));
