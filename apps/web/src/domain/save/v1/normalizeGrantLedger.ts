/** Supplies missing ledger fields when parsing an older v1 save. */
import { type GrantLedger, createEmptyGrantLedger } from "./types";

export const normalizeGrantLedger = (ledger: unknown): GrantLedger => {
  if (!ledger || typeof ledger !== "object") return createEmptyGrantLedger();
  const candidate = ledger as Partial<GrantLedger>;
  return {
    ...createEmptyGrantLedger(),
    ...candidate,
    statBonuses:
      candidate.statBonuses && typeof candidate.statBonuses === "object"
        ? candidate.statBonuses
        : {},
    skillRankGrantsByKey:
      candidate.skillRankGrantsByKey &&
      typeof candidate.skillRankGrantsByKey === "object"
        ? candidate.skillRankGrantsByKey
        : {},
    skillPreviousRanksBySource:
      candidate.skillPreviousRanksBySource &&
      typeof candidate.skillPreviousRanksBySource === "object"
        ? candidate.skillPreviousRanksBySource
        : {},
    skillChanceBonusesByKey:
      candidate.skillChanceBonusesByKey &&
      typeof candidate.skillChanceBonusesByKey === "object"
        ? candidate.skillChanceBonusesByKey
        : {},
    resourceMaxBonuses:
      candidate.resourceMaxBonuses &&
      typeof candidate.resourceMaxBonuses === "object"
        ? candidate.resourceMaxBonuses
        : {},
    armorBonuses:
      candidate.armorBonuses && typeof candidate.armorBonuses === "object"
        ? candidate.armorBonuses
        : {},
    pointsBonuses:
      candidate.pointsBonuses && typeof candidate.pointsBonuses === "object"
        ? candidate.pointsBonuses
        : {},
    abilityOwnershipById:
      candidate.abilityOwnershipById &&
      typeof candidate.abilityOwnershipById === "object"
        ? candidate.abilityOwnershipById
        : {},
    abilitySchoolUnlocksBySchool:
      candidate.abilitySchoolUnlocksBySchool &&
      typeof candidate.abilitySchoolUnlocksBySchool === "object"
        ? candidate.abilitySchoolUnlocksBySchool
        : {},
    abilitySchoolCircleUnlocksBySchool:
      candidate.abilitySchoolCircleUnlocksBySchool &&
      typeof candidate.abilitySchoolCircleUnlocksBySchool === "object"
        ? candidate.abilitySchoolCircleUnlocksBySchool
        : {},
    alchemyFreeRecipeSlotsByCircle:
      candidate.alchemyFreeRecipeSlotsByCircle &&
      typeof candidate.alchemyFreeRecipeSlotsByCircle === "object"
        ? candidate.alchemyFreeRecipeSlotsByCircle
        : {},
  };
};
