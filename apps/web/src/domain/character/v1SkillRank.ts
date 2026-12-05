/**
 * Why: v1 grant apply/undo code still writes a skill's stored `rank` (#35:
 * the engine derives skill grants from the handbook now, the v1 ledger path is
 * not removed yet). A skill entry can also hold the levels the sheet bought
 * (`boughtLevels`), which the engine reads instead of the rank; replacing the
 * whole entry would silently drop those purchases.
 * Use in: every v1 write of a skill's rank outside the sheet's purchase
 * (applyUnifiedEffects, decision rollbacks, the Zandalari Loa change).
 * Keep out: rank calculation (domain/engine/skills.ts).
 */
import type { SkillsByKey } from "@/types/schemas/skills";

/** Sets the v1 rank of a skill (removing the entry at 0), keeping its bought levels. */
export const setV1SkillRank = (
  skills: SkillsByKey,
  skillKey: string,
  rank: number,
): void => {
  const boughtLevels = skills[skillKey]?.boughtLevels;
  const normalized = Math.max(0, Math.floor(rank));
  if (boughtLevels) {
    skills[skillKey] = { rank: normalized, boughtLevels };
  } else if (normalized <= 0) {
    delete skills[skillKey];
  } else {
    skills[skillKey] = { rank: normalized };
  }
};
