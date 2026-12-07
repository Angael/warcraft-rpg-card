/**
 * Why: check access to alchemy features and flag recipes above the circle granted by the handbook.
 * Use in: tab gating and recipe tooltips.
 * Keep out: recipe calculations and inventory mutations.
 */
import { ALCHEMY_RECIPES_BY_ID } from "@/domain/alchemy/handbookAlchemy";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { getAlchemyFreeRecipeSlots } from "@/lib/alchemy/freeRecipes";
import type { Character } from "@/types/character";

/** The alchemy book (handbook id) and its abilities' id prefix. */
const ALCHEMY_SCHOOL_ID = "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i";
const ALCHEMY_ABILITY_PREFIX = "ability:ksiega_tajemnic_alchemicznych:";

const ROMAN_CIRCLES = ["", "I", "II", "III"];

export const recipeLearningWarning = (
  character: Character,
  recipeId: string,
): string | undefined => {
  const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
  const known = character.alchemy.knownRecipeIds;
  if (!recipe || recipe.circle === 0 || known.includes(recipeId)) return;

  const derived = deriveCharacter(character);
  const maxCircle = derived.schoolCircles[ALCHEMY_SCHOOL_ID]
    ? 3
    : (derived.schoolMaxCircle[ALCHEMY_SCHOOL_ID] ?? 0);
  if (recipe.circle <= maxCircle) return;

  const knownInCircle = known.filter(
    (id) => ALCHEMY_RECIPES_BY_ID[id]?.circle === recipe.circle,
  ).length;
  if (
    knownInCircle < getAlchemyFreeRecipeSlots(character, derived)[recipe.circle]
  )
    return;

  return maxCircle === 0
    ? "Brak dostępu do Księgi Tajemnic Alchemicznych."
    : `Brak dostępu do Kręgu ${ROMAN_CIRCLES[recipe.circle]} Księgi Tajemnic Alchemicznych.`;
};

const FIELD_EXPERIENCE_ABILITY_ID = `${ALCHEMY_ABILITY_PREFIX}doswiadczenie_polowe`;

export const hasAlchemySchoolAccess = (character: Character): boolean => {
  if (deriveCharacter(character).unlockedSchools[ALCHEMY_SCHOOL_ID]) {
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
