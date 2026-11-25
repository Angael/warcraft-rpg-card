/**
 * Why: rebuild persisted ability and school unlock state from the grant ledger.
 * Use in: grant rollback and reconciliation flows.
 * Keep out: source data definitions and UI-only helpers.
 */
import { type AbilitySchoolId, isAbilitySchoolId } from "@/types/enums";
import type { GrantLedger, SourceValueMap } from "@/types/grants/unified";
import type { Ability } from "@/types/schemas/abilities";

export const maxSourceValue = (sourceMap: SourceValueMap | undefined): number =>
  Object.values(sourceMap ?? {}).reduce(
    (max, value) => (value > max ? value : max),
    0,
  );

// Why: both path and talent rollback rebuild the same derived ability state
// from ledger ownership; keep this logic in one place to avoid divergence.
export const rebuildAbilitiesFromOwnership = (
  persistedAbilities: Ability[],
  ownershipById: GrantLedger["abilityOwnershipById"],
): Ability[] => {
  const kept = persistedAbilities.filter((ability) => {
    if (!ability.abilityId) return true;
    if (ability.bought) return true;
    return Boolean(ownershipById[ability.abilityId]);
  });

  for (const [abilityId, ownership] of Object.entries(ownershipById)) {
    const existingIndex = kept.findIndex(
      (entry) => entry.abilityId === abilityId,
    );
    if (existingIndex >= 0) {
      kept[existingIndex] = {
        ...kept[existingIndex],
        bought: kept[existingIndex].bought ?? ownership.bought,
        grantedBySourceIds: ownership.grantedBySourceIds,
      };
      continue;
    }
    kept.push({
      abilityId,
      bought: ownership.bought,
      grantedBySourceIds: ownership.grantedBySourceIds,
    });
  }

  return kept;
};

export const unlockedSchoolsFromLedger = (
  ledger: GrantLedger,
): AbilitySchoolId[] =>
  Object.entries(ledger.abilitySchoolUnlocksBySchool)
    .filter(([, sourceIds]) => (sourceIds ?? []).length > 0)
    .map(([schoolId]) => schoolId)
    .filter(isAbilitySchoolId);

export const unlockedSchoolCirclesFromLedger = (
  ledger: GrantLedger,
): Partial<Record<AbilitySchoolId, number>> =>
  Object.fromEntries(
    Object.entries(ledger.abilitySchoolCircleUnlocksBySchool).flatMap(
      ([schoolId, sourceMap]) => {
        const circle = Object.values(sourceMap ?? {}).reduce(
          (max, value) => Math.max(max, value),
          0,
        );
        return circle > 0 ? [[schoolId, circle]] : [];
      },
    ),
  );
