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
    a.label.localeCompare(b.label, "pl"),
  );
};
