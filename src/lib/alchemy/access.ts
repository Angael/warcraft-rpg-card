/**
 * Why: answer whether a character has access to alchemy features.
 * Use in: tab gating and alchemy-related UI visibility checks.
 * Keep out: recipe calculations and inventory mutations.
 */
import type { Character } from "@/types/character";
import { ABILITY_SCHOOL_ID } from "@/types/enums";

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
