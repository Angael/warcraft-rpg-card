/** Updates the live character's recipes, brews potions and changes the preparation pool. */
import { ALCHEMY_RECIPES_BY_ID } from "@/domain/alchemy/handbookAlchemy";
import { withAlwaysKnownAlchemyRecipeIds } from "@/domain/character/alchemyRecipes";
import { addAlchemy, takeAlchemy } from "@/domain/character/alchemyStock";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { grantedPathOptionIds } from "@/domain/engine/progression";
import { calculateAlchemyPreparationPoints } from "@/lib/calculations";
import type { Character } from "@/types/character";
import { produce } from "immer";

export const setAlchemyRecipeKnown = (
  character: Character,
  recipeId: string,
  known: boolean,
): Character => {
  const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
  if (!recipe) return character;
  if (!known && recipe.puCost === 0) return character;

  const previous = character.alchemy.knownRecipeIds;
  const knownRecipeIds = withAlwaysKnownAlchemyRecipeIds(
    known
      ? previous.includes(recipeId)
        ? previous
        : [...previous, recipeId]
      : previous.filter((id) => id !== recipeId),
  );

  return produce(character, (draft) => {
    draft.alchemy.knownRecipeIds = knownRecipeIds;
  });
};

/** Uses up what the recipe takes and puts the potions in the inventory. */
export const brewAlchemyRecipe = (
  character: Character,
  recipeId: string,
  quantity: number,
): Character => {
  const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
  if (!recipe) return character;

  const count = Math.max(1, Math.floor(quantity));
  const left = recipe.ingredients.reduce(
    (gear, { ingredientId, amount }) =>
      takeAlchemy(gear, ingredientId, amount * count),
    character.gear,
  );
  return {
    ...character,
    gear: addAlchemy(left, { alchemyId: recipe.id, count, notes: "" }).gear,
  };
};

export const setAlchemyHerbalismPrepSpentTotal = (
  character: Character,
  amount: number,
): Character =>
  produce(character, (draft) => {
    draft.alchemy.herbalismPrepSpentTotal = Math.max(0, Math.floor(amount));
  });

/** The pool of „Zestaw Małego Alchemika”; 0 without it. */
export const maxAlchemyPreparation = (character: Character): number =>
  calculateAlchemyPreparationPoints(
    deriveCharacter(character).characteristics.INT.total,
    grantedPathOptionIds(character),
  );

export const updateAlchemyPreparationPoints = (
  character: Character,
  points: number,
): Character => {
  const max = maxAlchemyPreparation(character);
  return produce(character, (draft) => {
    draft.alchemy.alchemyPreparationPoints = Math.min(
      Math.max(0, max),
      Math.max(0, Math.floor(points || 0)),
    );
  });
};
