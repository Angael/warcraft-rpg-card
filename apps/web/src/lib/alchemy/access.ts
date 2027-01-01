/**
 * Why: check access to alchemy features and flag recipes the handbook does not let the character make.
 * Use in: tab gating and recipe cards.
 * Keep out: recipe calculations and inventory mutations.
 */
import { ALCHEMY_RECIPES_BY_ID } from "@/domain/alchemy/handbookAlchemy";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import {
  getAlchemyFreeRecipeSlots,
  getAppliedFreeRecipeIds,
} from "@/lib/alchemy/freeRecipes";
import type { Character } from "@/types/character";

/** The alchemy book (handbook id) and its abilities' id prefix. */
const ALCHEMY_SCHOOL_ID = "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i";
const ALCHEMY_ABILITY_PREFIX = "ability:ksiega_tajemnic_alchemicznych:";
const SPECIFIC_BREWS_ID = `${ALCHEMY_ABILITY_PREFIX}specyficzne_wywary`;

const ROMAN_CIRCLES = ["", "I", "II", "III"];

/**
 * Why the character should not learn or brew this recipe; undefined when nothing stands in the way. It stays after the
 * recipe is marked as known: the GM may allow it, but the sheet does not forget the rule.
 */
export const recipeWarning = (
  character: Character,
  recipeId: string,
): string | undefined => {
  const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
  if (!recipe) return;
  const derived = deriveCharacter(character);
  // "Tabela Mikstur specyficznych [Brak kosztu PU; wymaga zdolności „Specyficzne Wywary”]" (s. 421).
  if (recipe.circle === 0)
    return derived.abilities[SPECIFIC_BREWS_ID]
      ? undefined
      : "Wymaga zdolności „Specyficzne Wywary”.";

  const maxCircle = derived.schoolCircles[ALCHEMY_SCHOOL_ID]
    ? 3
    : (derived.schoolMaxCircle[ALCHEMY_SCHOOL_ID] ?? 0);
  if (recipe.circle <= maxCircle) return;

  const known = character.alchemy.knownRecipeIds;
  const isFree = known.includes(recipeId)
    ? getAppliedFreeRecipeIds(character, derived).includes(recipeId)
    : known.filter((id) => ALCHEMY_RECIPES_BY_ID[id]?.circle === recipe.circle)
        .length < getAlchemyFreeRecipeSlots(character, derived)[recipe.circle];
  if (isFree) return;

  return maxCircle === 0
    ? "Brak dostępu do Księgi Tajemnic Alchemicznych."
    : `Brak dostępu do Kręgu ${ROMAN_CIRCLES[recipe.circle]} Księgi Tajemnic Alchemicznych.`;
};

export const hasAlchemySchoolAccess = (character: Character): boolean => {
  if (deriveCharacter(character).unlockedSchools[ALCHEMY_SCHOOL_ID]) {
    return true;
  }

  return character.abilities.abilities.some((ability) =>
    ability.abilityId?.startsWith(ALCHEMY_ABILITY_PREFIX),
  );
};
