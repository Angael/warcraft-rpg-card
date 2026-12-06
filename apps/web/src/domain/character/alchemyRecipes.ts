/** Keeps the free handbook recipes available in both live sheets and older saves. */
import { ALCHEMY_RECIPES } from "@/domain/alchemy/handbookAlchemy";

const ALWAYS_KNOWN_ALCHEMY_RECIPE_IDS = ALCHEMY_RECIPES.filter(
  (recipe) => recipe.puCost === 0,
).map((recipe) => recipe.id);

export const withAlwaysKnownAlchemyRecipeIds = (
  recipeIds: string[],
): string[] =>
  Array.from(new Set([...recipeIds, ...ALWAYS_KNOWN_ALCHEMY_RECIPE_IDS]));
