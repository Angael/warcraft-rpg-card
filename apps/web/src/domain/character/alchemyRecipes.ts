/** Keeps the free handbook recipes available in both live sheets and older saves. */
import { ALCHEMY_RECIPES_BY_ID } from "@/data/alchemy";

const ALWAYS_KNOWN_ALCHEMY_RECIPE_IDS = Object.values(ALCHEMY_RECIPES_BY_ID)
  .filter((recipe) => recipe.puCost === 0)
  .map((recipe) => recipe.id);

export const withAlwaysKnownAlchemyRecipeIds = (
  recipeIds: string[],
): string[] =>
  Array.from(new Set([...recipeIds, ...ALWAYS_KNOWN_ALCHEMY_RECIPE_IDS]));
