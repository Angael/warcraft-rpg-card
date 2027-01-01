/** Assign free slots once in the same order for PU spending and handbook rewards. */
import type { AlchemyRecipeDefinition } from "@/types/alchemy";
import { ALCHEMY_RECIPES_BY_ID } from "./handbookAlchemy";
type Slots = (circle: AlchemyRecipeDefinition["circle"]) => number;
export function freeRecipeIds(ids: readonly string[], slots: Slots) {
  const knownRecipes = [...new Set(ids)]
    .map((recipeId) => ALCHEMY_RECIPES_BY_ID[recipeId])
    .filter((recipe): recipe is AlchemyRecipeDefinition => Boolean(recipe))
    .sort((a, b) => a.name.localeCompare(b.name, "pl-PL"));

  const applied: string[] = [];
  const appliedCounts: Record<number, number> = {};

  for (const recipe of knownRecipes) {
    if ((appliedCounts[recipe.circle] ?? 0) >= slots(recipe.circle)) {
      continue;
    }
    applied.push(recipe.id);
    appliedCounts[recipe.circle] = (appliedCounts[recipe.circle] ?? 0) + 1;
  }

  return applied;
}

export function boughtRecipeCount(ids: readonly string[], slots: Slots) {
  const free = new Set(freeRecipeIds(ids, slots));
  return [...new Set(ids)].filter(
    (id) => !free.has(id) && (ALCHEMY_RECIPES_BY_ID[id]?.puCost ?? 0) > 0,
  ).length;
}
