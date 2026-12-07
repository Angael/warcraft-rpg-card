/**
 * Calculates the handbook's starting skill refunds (p. 15) from the engine's per-source ranks.
 *
 * Decision (#78): any two starting sources can repeat each other, class and path included, but only
 * a level given twice is refunded. Wojownik's "Parada (1)" and Gladiator's "Parada (2)" are two
 * different levels, so they refund nothing.
 */
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import { pathLevelsOf } from "./progression";
import { type SkillRankContribution, skillLevelCost } from "./skills";

export interface StartingDuplicateRefunds {
  basic: number;
  general: number;
}

export const startingDuplicateRefunds = (
  ranks: Record<string, SkillRankContribution[]>,
  identity: {
    raceId?: string;
    originId?: string;
    classId?: string;
    pathId?: string;
  },
): StartingDuplicateRefunds => {
  // In creation order: a later source repeats what the earlier ones gave.
  const sources = [
    identity.raceId,
    identity.originId,
    identity.classId,
    ...pathLevelsOf(identity.pathId)
      .filter(({ level }) => level === 1)
      .map(({ id }) => id),
  ];
  const refunds: StartingDuplicateRefunds = { basic: 0, general: 0 };
  for (const [skillKey, parts] of Object.entries(ranks)) {
    const category = getSkillReferenceByKey(skillKey)?.category;
    if (!category) continue;
    const given = new Set<number>();
    for (const sourceId of sources) {
      const part = parts.find((candidate) => candidate.sourceId === sourceId);
      if (!part) continue;
      let repeated = false;
      for (let level = part.firstRank ?? 1; level <= part.amount; level++) {
        if (given.has(level)) {
          repeated = true;
          if (category !== "basic")
            refunds.general += skillLevelCost(category, level);
        }
        given.add(level);
      }
      // A repeated basic skill gives back 1 PU, however many levels repeat.
      if (category === "basic" && repeated) refunds.basic += 1;
    }
  }
  return refunds;
};
