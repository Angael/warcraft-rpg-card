/**
 * Why: convert grant option definitions into concrete unified effects payloads.
 * Use in: path and talent decision application logic.
 * Keep out: direct character mutation and UI formatting.
 */
import {
  clampSkillRank,
  getSkillReferenceByKey,
} from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import {
  CHARACTERISTICS,
  type Characteristic,
  isAbilitySchoolId,
} from "@/types/enums";
import type {
  UnifiedAlchemyRecipeCircle,
  UnifiedGrantEffects,
  UnifiedPointsBonuses,
  UnifiedResourceMaxBonuses,
  UnifiedSkillRankInput,
} from "@/types/grants/unified";

export interface UnifiedOptionGrantInput {
  statBonuses?: Partial<Record<Characteristic, number>>;
  selectedCharacteristicBonuses?: Array<{
    parameterId: string;
    amount: number;
  }>;
  skillRanks?: UnifiedSkillRankInput[];
  skillChanceBonuses?: Array<{
    skillKey: string;
    amount: number;
  }>;
  resourceMaxBonuses?: UnifiedResourceMaxBonuses;
  armorBonus?: number;
  abilities?: Array<{ id: string }>;
  abilitySchoolUnlocks?: string[];
  abilitySchoolCircleUnlocks?: Array<{
    schoolId: string;
    circle: number;
  }>;
  alchemyFreeRecipeSlots?: Array<{
    circle: number;
    count: number;
  }>;
  pointsBonuses?: UnifiedPointsBonuses;
}

const isCharacteristic = (value: string): value is Characteristic =>
  CHARACTERISTICS.includes(value as Characteristic);
const isAlchemyRecipeCircle = (
  value: number,
): value is UnifiedAlchemyRecipeCircle => value >= 0 && value <= 3;

const addStatBonus = (
  target: Partial<Record<Characteristic, number>>,
  characteristic: Characteristic,
  amount: number,
) => {
  target[characteristic] = (target[characteristic] ?? 0) + amount;
};

const addResourceBonus = (
  target: UnifiedResourceMaxBonuses,
  key: keyof UnifiedResourceMaxBonuses,
  amount: number,
) => {
  target[key] = (target[key] ?? 0) + amount;
};

const addPointBonus = (
  target: UnifiedPointsBonuses,
  key: keyof UnifiedPointsBonuses,
  amount: number,
) => {
  target[key] = (target[key] ?? 0) + amount;
};

const compactEffects = (effects: UnifiedGrantEffects): UnifiedGrantEffects => {
  const next: UnifiedGrantEffects = { ...effects };

  if (!Object.keys(next.statBonuses ?? {}).length) next.statBonuses = undefined;
  if (!(next.skillRanks?.length ?? 0)) next.skillRanks = undefined;
  if (!(next.skillChanceBonuses?.length ?? 0))
    next.skillChanceBonuses = undefined;
  if (!(next.abilities?.length ?? 0)) next.abilities = undefined;
  if (!(next.abilitySchoolUnlocks?.length ?? 0))
    next.abilitySchoolUnlocks = undefined;
  if (!(next.abilitySchoolCircleUnlocks?.length ?? 0))
    next.abilitySchoolCircleUnlocks = undefined;
  if (!(next.alchemyFreeRecipeSlots?.length ?? 0))
    next.alchemyFreeRecipeSlots = undefined;
  if (!Object.keys(next.resourceMaxBonuses ?? {}).length)
    next.resourceMaxBonuses = undefined;
  if (!Object.keys(next.pointsBonuses ?? {}).length)
    next.pointsBonuses = undefined;
  if (!next.armorBonus) next.armorBonus = undefined;

  return next;
};

// Why: path and talent decisions build the same UnifiedGrantEffects structure;
// this avoids drift between two independent grant builders.
export const buildUnifiedEffectsFromOptionGrants = (
  character: Pick<Character, "skills">,
  grants: UnifiedOptionGrantInput,
  selectedParameters: Record<string, string> = {},
  keepOverlappingSkillGrants = false,
): UnifiedGrantEffects => {
  const effects: UnifiedGrantEffects = {
    statBonuses: {},
    skillRanks: [],
    skillChanceBonuses: [],
    abilities: [],
    abilitySchoolUnlocks: [],
    abilitySchoolCircleUnlocks: [],
    alchemyFreeRecipeSlots: [],
    resourceMaxBonuses: {},
    pointsBonuses: {},
    armorBonus: 0,
  };

  for (const [key, value] of Object.entries(grants.statBonuses ?? {})) {
    if (!isCharacteristic(key)) continue;
    const amount = value ?? 0;
    if (!amount) continue;
    addStatBonus(effects.statBonuses ?? {}, key, amount);
  }

  for (const selectable of grants.selectedCharacteristicBonuses ?? []) {
    const chosen = selectedParameters[selectable.parameterId];
    if (!chosen || !isCharacteristic(chosen)) continue;
    if (!selectable.amount) continue;
    addStatBonus(effects.statBonuses ?? {}, chosen, selectable.amount);
  }

  for (const grant of grants.skillRanks ?? []) {
    const skillKey = grant.skillKey?.trim();
    if (!skillKey) continue;
    const reference = getSkillReferenceByKey(skillKey);
    if (!reference) continue;
    const normalizedRank = clampSkillRank(reference, grant.rank);
    const previousRank = character.skills[skillKey]?.rank ?? 0;
    if (
      normalizedRank <= 0 ||
      (!keepOverlappingSkillGrants && normalizedRank <= previousRank)
    )
      continue;
    effects.skillRanks?.push({
      skillKey,
      rank: normalizedRank,
      previousRank,
    });
  }

  for (const grant of grants.skillChanceBonuses ?? []) {
    const skillKey = grant.skillKey?.trim();
    if (!skillKey) continue;
    if (!grant.amount) continue;
    effects.skillChanceBonuses?.push({
      skillKey,
      amount: grant.amount,
    });
  }

  for (const ability of grants.abilities ?? []) {
    const abilityId = ability.id?.trim();
    if (!abilityId) continue;
    effects.abilities?.push({ abilityId });
  }

  for (const schoolId of grants.abilitySchoolUnlocks ?? []) {
    if (!isAbilitySchoolId(schoolId)) continue;
    effects.abilitySchoolUnlocks?.push(schoolId);
  }

  for (const entry of grants.abilitySchoolCircleUnlocks ?? []) {
    if (!isAbilitySchoolId(entry.schoolId)) continue;
    const circle = Math.max(0, Math.floor(entry.circle));
    if (!circle) continue;
    effects.abilitySchoolCircleUnlocks?.push({
      schoolId: entry.schoolId,
      circle,
    });
  }

  for (const entry of grants.alchemyFreeRecipeSlots ?? []) {
    const circle = Math.floor(entry.circle);
    const count = Math.floor(entry.count);
    if (!isAlchemyRecipeCircle(circle)) continue;
    if (!Number.isFinite(count) || count <= 0) continue;
    effects.alchemyFreeRecipeSlots?.push({ circle, count });
  }

  for (const [key, value] of Object.entries(grants.resourceMaxBonuses ?? {})) {
    const amount = value ?? 0;
    if (!amount) continue;
    addResourceBonus(
      effects.resourceMaxBonuses ?? {},
      key as keyof UnifiedResourceMaxBonuses,
      amount,
    );
  }

  for (const [key, value] of Object.entries(grants.pointsBonuses ?? {})) {
    const amount = value ?? 0;
    if (!amount) continue;
    addPointBonus(
      effects.pointsBonuses ?? {},
      key as keyof UnifiedPointsBonuses,
      amount,
    );
  }

  if (grants.armorBonus) {
    effects.armorBonus = (effects.armorBonus ?? 0) + grants.armorBonus;
  }

  return compactEffects(effects);
};

// Why: path decisions can combine multiple selected options into one source
// bundle; this keeps merge semantics consistent with builder output.
export const mergeUnifiedGrantEffects = (
  target: UnifiedGrantEffects,
  source: UnifiedGrantEffects,
): UnifiedGrantEffects => {
  const merged: UnifiedGrantEffects = {
    statBonuses: { ...(target.statBonuses ?? {}) },
    skillRanks: [...(target.skillRanks ?? [])],
    skillChanceBonuses: [...(target.skillChanceBonuses ?? [])],
    abilities: [...(target.abilities ?? [])],
    abilitySchoolUnlocks: [...(target.abilitySchoolUnlocks ?? [])],
    abilitySchoolCircleUnlocks: [...(target.abilitySchoolCircleUnlocks ?? [])],
    alchemyFreeRecipeSlots: [...(target.alchemyFreeRecipeSlots ?? [])],
    resourceMaxBonuses: { ...(target.resourceMaxBonuses ?? {}) },
    pointsBonuses: { ...(target.pointsBonuses ?? {}) },
    armorBonus: target.armorBonus ?? 0,
  };

  for (const [key, value] of Object.entries(source.statBonuses ?? {})) {
    addStatBonus(merged.statBonuses ?? {}, key as Characteristic, value ?? 0);
  }
  for (const [key, value] of Object.entries(source.resourceMaxBonuses ?? {})) {
    addResourceBonus(
      merged.resourceMaxBonuses ?? {},
      key as keyof UnifiedResourceMaxBonuses,
      value ?? 0,
    );
  }
  for (const [key, value] of Object.entries(source.pointsBonuses ?? {})) {
    addPointBonus(
      merged.pointsBonuses ?? {},
      key as keyof UnifiedPointsBonuses,
      value ?? 0,
    );
  }

  merged.skillRanks?.push(...(source.skillRanks ?? []));
  merged.skillChanceBonuses?.push(...(source.skillChanceBonuses ?? []));
  merged.abilities?.push(...(source.abilities ?? []));
  merged.abilitySchoolUnlocks?.push(...(source.abilitySchoolUnlocks ?? []));
  merged.abilitySchoolCircleUnlocks?.push(
    ...(source.abilitySchoolCircleUnlocks ?? []),
  );
  merged.alchemyFreeRecipeSlots?.push(...(source.alchemyFreeRecipeSlots ?? []));
  merged.armorBonus = (merged.armorBonus ?? 0) + (source.armorBonus ?? 0);

  return compactEffects(merged);
};
