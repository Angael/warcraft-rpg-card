/**
 * Why: class-book purchases combine the standard talent unlock with book-specific level requirements.
 * Use in: the character sheet's class ability picker after resolving school access.
 */
import {
  ABILITY_SCHOOL_ID,
  type AbilitySchoolId,
  CLASS_ID,
} from "@/types/enums";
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
    classId === CLASS_ID.majster
  ) {
    return level >= 15;
  }
  if (schoolId === ABILITY_SCHOOL_ID.ksiega_manewrow_jezdzieckich) {
    return level >= 10;
  }
  if (
    schoolId === ABILITY_SCHOOL_ID.ksiega_paktow &&
    classId === CLASS_ID.szaman
  ) {
    return level >= 10;
  }

  const requiresCircleUnlock =
    classId === CLASS_ID.wojownik ||
    classId === CLASS_ID.lotr ||
    classId === CLASS_ID.druid ||
    classId === CLASS_ID.mag;
  return !requiresCircleUnlock || (unlockedCircles[schoolId] ?? 0) >= krag;
}
