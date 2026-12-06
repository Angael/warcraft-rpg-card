/** Parsed v1 save shape and its source ledger, used only while reading old saves. */
import { CHARACTER_SCHEMA_VERSION, type Character } from "@/types/character";
import type { AbilitySchoolId, Characteristic } from "@/types/enums";
import type {
  SkillKey,
  UnifiedAlchemyRecipeCircle,
} from "@/types/grants/unified";

export interface V1CharacterRecord extends Character {
  grantLedger: GrantLedger;
}

export const isV1CharacterRecord = (
  character: Character,
): character is V1CharacterRecord =>
  character.schemaVersion < CHARACTER_SCHEMA_VERSION &&
  "grantLedger" in character;

export type GrantSourceId = string;
export type AbilityId = string;
export type SourceValueMap = Record<GrantSourceId, number>;
export type SkillSourceValueLedger = Record<SkillKey, SourceValueMap>;
export type SourceSkillValueLedger = Record<
  GrantSourceId,
  Record<SkillKey, number>
>;

export type SourceNumericLedger<T extends string> = Partial<
  Record<T, SourceValueMap>
>;

export interface AbilityOwnershipLedgerEntry {
  bought: boolean;
  grantedBySourceIds: GrantSourceId[];
}

export interface GrantLedger {
  // Why: keep all stat changes keyed by source so rollback can remove only one
  // contributor without touching overlapping grants from other sources.
  statBonuses: SourceNumericLedger<Characteristic>;
  // Why: skill rank grants are "max wins", so each source must keep its offered
  // rank to recompute correctly after rollback.
  skillRankGrantsByKey: SkillSourceValueLedger;
  // Why: skill rank grants can upgrade existing non-grant rank; rollback needs
  // to restore exact previous rank for that source when it is removed.
  skillPreviousRanksBySource: SourceSkillValueLedger;
  // Why: skill chance is additive and must support overlap-safe rollback.
  skillChanceBonusesByKey: SkillSourceValueLedger;
  // Why: resource caps and point pools can be affected by many grants at once.
  resourceMaxBonuses: SourceNumericLedger<
    "health" | "energy" | "stamina" | "preparationPoints" | "destinyPoints"
  >;
  armorBonuses: SourceValueMap;
  pointsBonuses: SourceNumericLedger<
    | "triumfBaseline"
    | "preparationPoints"
    | "freeBasicPu"
    | "generalPu"
    | "alchemyRecipePu"
  >;
  // Why: abilities can be both bought and granted by multiple sources; this
  // tracks ownership to preserve/refund correctly on source changes.
  abilityOwnershipById: Record<AbilityId, AbilityOwnershipLedgerEntry>;
  // Why: school unlocks/circles overlap between sources; keeping source sets
  // makes rollback deterministic.
  abilitySchoolUnlocksBySchool: Partial<
    Record<AbilitySchoolId, GrantSourceId[]>
  >;
  abilitySchoolCircleUnlocksBySchool: Partial<
    Record<AbilitySchoolId, SourceValueMap>
  >;
  alchemyFreeRecipeSlotsByCircle: Partial<
    Record<UnifiedAlchemyRecipeCircle, SourceValueMap>
  >;
}

export const createEmptyGrantLedger = (): GrantLedger => ({
  statBonuses: {},
  skillRankGrantsByKey: {},
  skillPreviousRanksBySource: {},
  skillChanceBonusesByKey: {},
  resourceMaxBonuses: {},
  armorBonuses: {},
  pointsBonuses: {},
  abilityOwnershipById: {},
  abilitySchoolUnlocksBySchool: {},
  abilitySchoolCircleUnlocksBySchool: {},
  alchemyFreeRecipeSlotsByCircle: {},
});
