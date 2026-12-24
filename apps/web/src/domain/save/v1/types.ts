/** Parsed v1 save shape and its source ledger, used only while reading old saves. */
import type { Character } from "@/types/character";
import type { Characteristic } from "@/types/enums";
import type { UnifiedAlchemyRecipeCircle } from "@/types/grants/unified";
import type { NamedResource, Resource, Resources } from "@/types/schemas";
import type { LegacyInventory } from "../legacyInventory";
import type { AlchemyWithQuestMarks } from "../saveV2";
import type { V1SchoolId } from "./schoolIds";

/** v1 has one class pool: `energy`, named "Energia" or "Gniew". */
interface V1Resources extends Resources {
  energy: Resource;
  energyName: string;
  /** The one extra resource: Triumf typed in by hand, or anything else. */
  other: NamedResource;
  maxEnergyBonus: number;
}

export interface V1CharacterRecord extends Character {
  resources: V1Resources;
  alchemy: AlchemyWithQuestMarks;
  weapons?: LegacyInventory["weapons"];
  equipment: Character["equipment"] & Partial<LegacyInventory["equipment"]>;
  abilities: Character["abilities"] & { bumBonusFromEquipment?: number };
  grantLedger: GrantLedger;
}

export type GrantSourceId = string;
export type AbilityId = string;
export type SourceValueMap = Record<GrantSourceId, number>;
export type SkillSourceValueLedger = Record<string, SourceValueMap>;
export type SourceSkillValueLedger = Record<
  GrantSourceId,
  Record<string, number>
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
  abilitySchoolUnlocksBySchool: Partial<Record<V1SchoolId, GrantSourceId[]>>;
  abilitySchoolCircleUnlocksBySchool: Partial<
    Record<V1SchoolId, SourceValueMap>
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
