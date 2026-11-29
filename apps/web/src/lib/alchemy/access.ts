/**
 * Why: answer whether a character has access to alchemy features and may learn a recipe circle (Circle III gating).
 * Use in: tab gating, alchemy UI, and the recipe-learning mutation.
 * Keep out: recipe calculations and inventory mutations.
 */
import { ALCHEMY_RECIPES_BY_ID } from "@/data/alchemy";
import { getAlchemyFreeRecipeSlots } from "@/lib/alchemy/freeRecipes";
import type { AlchemyRecipeDefinition } from "@/types/alchemy";
import type { Character } from "@/types/character";
import { ABILITY_SCHOOL_ID, CLASS_PATH_ID } from "@/types/enums";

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
  const unlocked =
    character.abilities.unlockedClassAbilityCircles?.[
      ABILITY_SCHOOL_ID.prawa_mikstur
    ] ?? 0;
  return unlocked >= circle;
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

const FIELD_EXPERIENCE_ABILITY_ID = "school:prawa_mikstur:doswiadczenie_polowe";

export const hasAlchemySchoolAccess = (character: Character): boolean => {
  if (
    character.abilities.unlockedClassAbilitySchools.includes(
      ABILITY_SCHOOL_ID.prawa_mikstur,
    )
  ) {
    return true;
  }

  return character.abilities.abilities.some((ability) =>
    ability.abilityId?.startsWith("school:prawa_mikstur:"),
  );
};

export const hasFieldExperience = (character: Character): boolean =>
  character.abilities.abilities.some(
    (ability) => ability.abilityId === FIELD_EXPERIENCE_ABILITY_ID,
  );
