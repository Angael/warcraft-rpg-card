/**
 * Why: answer whether a character has access to alchemy features and may learn a recipe circle (Circle III gating); book access and circle III come from the engine (#35, rebuilt from the handbook).
 * Use in: tab gating, alchemy UI, and the recipe-learning mutation.
 * Keep out: recipe calculations and inventory mutations.
 */
import { ALCHEMY_RECIPES_BY_ID } from "@/data/alchemy";
import { deriveFromV1 } from "@/domain/engine/fromV1";
import { getAlchemyFreeRecipeSlots } from "@/lib/alchemy/freeRecipes";
import type { AlchemyRecipeDefinition } from "@/types/alchemy";
import type { Character } from "@/types/character";
import { CLASS_PATH_ID } from "@/types/enums";

/** The alchemy book (handbook id) and its abilities' id prefix. */
const ALCHEMY_SCHOOL_ID = "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i";
const ALCHEMY_ABILITY_PREFIX = "ability:ksiega_tajemnic_alchemicznych:";

export const hasAlchemyCircleAccess = (
  character: Character,
  circle: AlchemyRecipeDefinition["circle"],
): boolean => {
  if (circle <= 2) return true;
  if (
    character.pathId !== CLASS_PATH_ID.lotr_truciciel &&
    character.classPathId !== CLASS_PATH_ID.lotr_truciciel
  )
    return true;
  const circles =
    deriveFromV1(character).schoolCircles[ALCHEMY_SCHOOL_ID];
  return (circles?.parts.length ? 3 : 2) >= circle;
};

/**
 * Whether the character may newly learn this recipe. Without circle access a
 * recipe is still learnable while a granted free slot of that circle is
 * unused (Truciciel level 16 grants one Circle III recipe regardless).
 */
export const canLearnAlchemyRecipe = (
  character: Character,
  recipeId: string,
): boolean => {
  const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
  if (!recipe) return false;
  if (hasAlchemyCircleAccess(character, recipe.circle)) return true;
  const knownInCircle = character.alchemy.knownRecipeIds.filter(
    (id) => ALCHEMY_RECIPES_BY_ID[id]?.circle === recipe.circle,
  ).length;
  return knownInCircle < getAlchemyFreeRecipeSlots(character)[recipe.circle];
};

const FIELD_EXPERIENCE_ABILITY_ID = `${ALCHEMY_ABILITY_PREFIX}doswiadczenie_polowe`;

export const hasAlchemySchoolAccess = (character: Character): boolean => {
  if (
    deriveFromV1(character).unlockedSchools[ALCHEMY_SCHOOL_ID]
  ) {
    return true;
  }

  return character.abilities.abilities.some((ability) =>
    ability.abilityId?.startsWith(ALCHEMY_ABILITY_PREFIX),
  );
};

export const hasFieldExperience = (character: Character): boolean =>
  character.abilities.abilities.some(
    (ability) => ability.abilityId === FIELD_EXPERIENCE_ABILITY_ID,
  );
