/** Calculates the handbook's starting skill refunds from the engine's per-source ranks. */
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import { pathLevelsOf } from "./progression";
import { type SkillContribution, skillLevelCost } from "./skills";

export interface StartingDuplicateRefunds {
  basic: number;
  general: number;
}

export const startingDuplicateRefunds = (
  ranks: Record<string, SkillContribution[]>,
  identity: {
    raceId?: string;
    originId?: string;
    classId?: string;
    pathId?: string;
  },
): StartingDuplicateRefunds => {
  const sources = new Set([
    identity.raceId,
    identity.originId,
    identity.classId,
    ...pathLevelsOf(identity.pathId)
      .filter(({ level }) => level === 1)
      .map(({ id }) => id),
  ]);
  const refunds: StartingDuplicateRefunds = { basic: 0, general: 0 };
  for (const [skillKey, parts] of Object.entries(ranks)) {
    const category = getSkillReferenceByKey(skillKey)?.category;
    if (!category) continue;
    // The highest grant sets the starting rank. Each other source refunds its overlapping ranks.
    const overlaps = parts
      .filter(({ sourceId }) => sources.has(sourceId))
      .map(({ amount }) => amount)
      .sort((a, b) => b - a)
      .slice(1);
    for (const rank of overlaps) {
      if (category === "basic") {
        refunds.basic += 1;
      } else {
        for (let level = 1; level <= rank; level++)
          refunds.general += skillLevelCost(category, level);
      }
    }
  }
  return refunds;
};
