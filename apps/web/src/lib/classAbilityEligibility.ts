/**
 * Why: class-book purchases combine the standard talent unlock with book-specific level requirements.
 * Use in: the character sheet's class ability picker after resolving school access.
 */
import { ABILITY_SCHOOL_ID, type AbilitySchoolId } from "@/types/enums";
import type { ClassAbilityBookEntry } from "./classAbilityBook";

type ClassBookAbility = Pick<ClassAbilityBookEntry, "krag" | "schoolId">;

export function canAddClassBookAbility(
  { krag, schoolId }: ClassBookAbility,
  classId: string,
  level: number,
  unlockedCircles: Partial<Record<AbilitySchoolId, number>>,
): boolean {
  if (schoolId === ABILITY_SCHOOL_ID.ksiega_paktow && krag === 2) {
    return level >= 5;
  }
  if (krag !== 3) return true;

  if (schoolId === ABILITY_SCHOOL_ID.ksiega_kosmosu) return level >= 20;
  if (
    schoolId === ABILITY_SCHOOL_ID.inzynieria_ogolna &&
    classId === "class:majster"
  ) {
    return level >= 15;
  }
  if (schoolId === ABILITY_SCHOOL_ID.ksiega_manewrow_jezdzieckich) {
    return level >= 10;
  }
  if (
    schoolId === ABILITY_SCHOOL_ID.ksiega_paktow &&
    classId === "class:szaman"
  ) {
    return level >= 10;
  }

  const requiresCircleUnlock =
    classId === "class:wojownik" ||
    classId === "class:lotr" ||
    classId === "class:druid" ||
    classId === "class:mag";
  return !requiresCircleUnlock || (unlockedCircles[schoolId] ?? 0) >= krag;
}
