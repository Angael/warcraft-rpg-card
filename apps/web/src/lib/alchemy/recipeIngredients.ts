/**
 * Why: a recipe's ingredients with their names and how many the character has (a potion can be an ingredient too).
 * Use in: RecipeCard, AlchemyBrewDialog.
 * Keep out: brewing (the store does it).
 */
import { alchemyItem } from "@/domain/alchemy/alchemyItems";
import { alchemyStock } from "@/domain/character/alchemyStock";
import type { AlchemyRecipeDefinition } from "@/types/alchemy";
import type { GearItem } from "@/types/schemas";

export const recipeIngredients = (
  recipe: AlchemyRecipeDefinition,
  gear: readonly GearItem[],
) =>
  recipe.ingredients.map(({ ingredientId: id, amount }) => {
    const { carried: available, packed } = alchemyStock(gear, id);
    return {
      id,
      amount,
      name: alchemyItem(id)?.name ?? id,
      available,
      /** "2", or "2, w jukach 3" when a mount carries some: those cannot be used. */
      owned: packed ? `${available}, w jukach ${packed}` : `${available}`,
    };
  });
