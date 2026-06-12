/**
 * Why: keep ability book browsing keyed by canonical IDs while UI labels stay cosmetic.
 * Use in: ability book filtering, grouping, and tab construction.
 * Keep out: React rendering and character store mutations.
 */
import type { AbilitySchoolId } from "@/types/enums";

export interface AbilityBookCandidate {
  id?: string;
  sourceType: "race" | "class";
  sourceLabel: string;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number | null;
  krag: number | null;
  schoolId: AbilitySchoolId | null;
  school: string | null;
}

export interface AbilityBookSchoolTab {
  schoolId: AbilitySchoolId;
  label: string;
}

export type AbilityBookTabId = "race" | AbilitySchoolId;

export interface AbilityBookCircleGroup {
  circleKey: string;
  circleLabel: string;
  circle: number | null;
  candidates: AbilityBookCandidate[];
}

const comparePolishLabels = (left: string, right: string): number =>
  left.localeCompare(right, "pl");

export const getAbilityBookSchoolTabs = (
  candidates: readonly AbilityBookCandidate[],
): AbilityBookSchoolTab[] => {
  const tabsById = new Map<AbilitySchoolId, AbilityBookSchoolTab>();

  for (const candidate of candidates) {
    if (!candidate.schoolId || !candidate.school?.trim()) continue;
    if (tabsById.has(candidate.schoolId)) continue;

    tabsById.set(candidate.schoolId, {
      schoolId: candidate.schoolId,
      label: candidate.school,
    });
  }

  return Array.from(tabsById.values()).sort((a, b) =>
    comparePolishLabels(a.label, b.label),
  );
};

const getCircleKey = (circle: number | null): string =>
  circle === null ? "no-circle" : `circle:${circle}`;

const getCircleLabel = (circle: number | null): string =>
  circle === null ? "Bez kręgu" : `Krąg ${circle}`;

export const getAbilityBookCircleGroups = (
  candidates: readonly AbilityBookCandidate[],
): AbilityBookCircleGroup[] => {
  const groupsByCircle = new Map<string, AbilityBookCircleGroup>();

  for (const candidate of candidates) {
    const circle = candidate.krag ?? null;
    const circleKey = getCircleKey(circle);
    const existingGroup = groupsByCircle.get(circleKey);

    if (existingGroup) {
      existingGroup.candidates.push(candidate);
      continue;
    }

    groupsByCircle.set(circleKey, {
      circleKey,
      circleLabel: getCircleLabel(circle),
      circle,
      candidates: [candidate],
    });
  }

  return Array.from(groupsByCircle.values()).sort((left, right) => {
    if (left.circle === null && right.circle === null) return 0;
    if (left.circle === null) return 1;
    if (right.circle === null) return -1;
    return left.circle - right.circle;
  });
};

export const getAbilityBookCircleGroupsBySchool = (
  candidates: readonly AbilityBookCandidate[],
  schoolIds: readonly AbilitySchoolId[],
): Map<AbilitySchoolId, AbilityBookCircleGroup[]> => {
  const candidatesBySchool = new Map<AbilitySchoolId, AbilityBookCandidate[]>(
    schoolIds.map((schoolId) => [schoolId, []]),
  );

  for (const candidate of candidates) {
    if (!candidate.schoolId || !candidatesBySchool.has(candidate.schoolId)) {
      continue;
    }
    candidatesBySchool.get(candidate.schoolId)?.push(candidate);
  }

  return new Map(
    schoolIds.map((schoolId) => [
      schoolId,
      getAbilityBookCircleGroups(candidatesBySchool.get(schoolId) ?? []),
    ]),
  );
};

export const sortAbilityBookSearchCandidates = (
  candidates: readonly AbilityBookCandidate[],
): AbilityBookCandidate[] =>
  [...candidates].sort((left, right) => {
    if (left.sourceType !== right.sourceType) {
      return left.sourceType === "race" ? -1 : 1;
    }

    if (left.schoolId !== right.schoolId) {
      if (left.schoolId === null) return -1;
      if (right.schoolId === null) return 1;
      return left.schoolId.localeCompare(right.schoolId);
    }

    return comparePolishLabels(left.name, right.name);
  });
