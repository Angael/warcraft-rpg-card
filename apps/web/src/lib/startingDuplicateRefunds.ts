/**
 * Why: handbook creation steps 3–4 refund overlapping race, class and starting path skills.
 * Use in: PU pool maths (puSpending).
 * Keep out: UI and store mutation.
 */
import {
  getOriginStartingData,
  getRaceStartingData,
} from "@/data/starting/raceStartingData";
import {
  toV1ClassId,
  toV1OriginId,
  toV1RaceId,
} from "@/domain/character/v1IdBridge";
import { deriveFromV1 } from "@/domain/engine/fromV1";
import { identityFromV1 } from "@/domain/engine/inputs";
import { pathLevelsOf } from "@/domain/engine/progression";
import { getClassStartingData } from "@/lib/classStartingData";
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import { CHARACTER_SCHEMA_VERSION, type Character } from "@/types/character";

export interface StartingDuplicateRefund {
  skillKey: string;
  category: "battle" | "basic" | "advanced";
  /** Ranks granted by the duplicating (later) sources, refunded as PU. */
  refundPU: number;
}

const addGrant = (
  bySource: Map<string, Map<string, number>>,
  sourceId: string,
  skillKey: string,
  rank: number,
) => {
  if (!skillKey || !(rank > 0)) return;
  const skills = bySource.get(sourceId) ?? new Map<string, number>();
  skills.set(skillKey, Math.max(skills.get(skillKey) ?? 0, Math.floor(rank)));
  bySource.set(sourceId, skills);
};

export const getStartingDuplicateRefunds = (
  character: Character,
): StartingDuplicateRefund[] => {
  const {
    raceId: raceSource,
    originId: originSource,
    classId: classSource,
    pathId,
  } = character.schemaVersion < CHARACTER_SCHEMA_VERSION
    ? identityFromV1(character)
    : character;
  // The path's level-1 options count under their path level (engine source).
  const startingPathSources = pathLevelsOf(pathId)
    .filter((level) => level.level === 1)
    .map((level) => level.id);
  const creationSources = [
    ...new Set([raceSource, originSource, classSource, ...startingPathSources]),
  ];

  // sourceId -> skillKey -> rank. Static data covers the fixed grants; the
  // engine adds choices such as an advanced skill package.
  const bySource = new Map<string, Map<string, number>>();
  const race = getRaceStartingData(toV1RaceId(raceSource));
  for (const grant of race?.base.skills ?? []) {
    addGrant(bySource, raceSource, grant.skillKey, grant.rank);
  }
  const origin = getOriginStartingData(
    toV1RaceId(raceSource),
    toV1OriginId(originSource),
  );
  for (const grant of origin?.skills ?? []) {
    addGrant(bySource, originSource, grant.skillKey, grant.rank);
  }
  const classData = getClassStartingData(toV1ClassId(classSource));
  for (const grant of [
    ...(classData?.basicSkills ?? []),
    ...(classData?.combatSkills ?? []),
    ...(classData?.advancedSkills ?? []),
  ]) {
    addGrant(bySource, classSource, grant.skillKey, grant.rank);
  }
  // Choices (advanced skill package, starting path) from the engine's grant
  // breakdown (#35: the save holds no ledger).
  for (const [skillKey, skill] of Object.entries(
    deriveFromV1(character).skills,
  )) {
    for (const part of skill.grantedBy) {
      if (creationSources.includes(part.sourceId)) {
        addGrant(bySource, part.sourceId, skillKey, part.amount);
      }
    }
  }

  const ranksBySkill = new Map<string, number[]>();
  for (const sourceId of creationSources) {
    for (const [skillKey, rank] of bySource.get(sourceId) ?? []) {
      ranksBySkill.set(skillKey, [...(ranksBySkill.get(skillKey) ?? []), rank]);
    }
  }

  const refunds: StartingDuplicateRefund[] = [];
  for (const [skillKey, ranks] of ranksBySkill) {
    if (ranks.length < 2) continue;
    const reference = getSkillReferenceByKey(skillKey);
    if (!reference) continue;
    // Only overlapping ranks repeat: everything except the highest grant.
    const overlappingRanks = [...ranks].sort((a, b) => b - a).slice(1);
    const refundPU = overlappingRanks.reduce((sum, rank) => {
      if (reference.category === "basic") return sum + 1;
      if (reference.category === "advanced") return sum + 2 * rank;
      // Battle ranks cost 1, 2 and 3 PU respectively (handbook p.18).
      return sum + (rank * (rank + 1)) / 2;
    }, 0);
    refunds.push({
      skillKey,
      category: reference.category,
      refundPU,
    });
  }
  return refunds.sort((a, b) => a.skillKey.localeCompare(b.skillKey));
};

/** Refunded PU split by destination pool (basic skills vs general PU). */
export const calculateStartingDuplicateRefundPU = (
  character: Character,
): { basic: number; general: number } => {
  const totals = { basic: 0, general: 0 };
  for (const refund of getStartingDuplicateRefunds(character)) {
    if (refund.category === "basic") totals.basic += refund.refundPU;
    else totals.general += refund.refundPU;
  }
  return totals;
};
