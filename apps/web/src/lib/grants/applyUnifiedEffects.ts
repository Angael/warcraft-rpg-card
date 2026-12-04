/**
 * Why: apply unified grant effects onto a character in one deterministic place.
 * Use in: path, talent, and quest reward application flows.
 * Keep out: grant source lookup policy and UI behavior.
 */
import { setV1SkillRank } from "@/domain/character/v1SkillRank";
import type { Character } from "@/types/character";
import {
  CHARACTERISTICS,
  type Characteristic,
  isAbilitySchoolId,
} from "@/types/enums";
import type { UnifiedGrantEffects } from "@/types/grants/unified";
import { produce } from "immer";

const withAddedGrantSource = (
  current: string[] | undefined,
  sourceId: string,
): string[] => {
  const existing = Array.isArray(current) ? current : [];
  if (!sourceId.trim()) return existing;
  if (existing.includes(sourceId)) return existing;
  return [...existing, sourceId];
};

// Why: path/talent/creation grant application used to duplicate state mutation
// logic in multiple files; this shared writer keeps behavior consistent.
export const applyUnifiedGrantEffectsToCharacter = (
  character: Character,
  effects: UnifiedGrantEffects,
  sourceId: string,
): Character =>
  produce(character, (draft) => {
    for (const [key, value] of Object.entries(effects.statBonuses ?? {})) {
      if (!CHARACTERISTICS.includes(key as Characteristic)) continue;
      draft.characteristics[key as Characteristic].bonus += value ?? 0;
    }

    const bonuses = effects.resourceMaxBonuses;
    if (bonuses) {
      if (bonuses.health) {
        draft.resources.maxHealthBonus += bonuses.health;
        draft.resources.health.current = Math.max(
          0,
          draft.resources.health.current + bonuses.health,
        );
      }
      if (bonuses.energy) {
        draft.resources.maxEnergyBonus += bonuses.energy;
        draft.resources.energy.current = Math.max(
          0,
          draft.resources.energy.current + bonuses.energy,
        );
      }
      if (bonuses.stamina) {
        draft.resources.maxStaminaBonus += bonuses.stamina;
        draft.resources.stamina.current = Math.max(
          0,
          draft.resources.stamina.current + bonuses.stamina,
        );
      }
      if (bonuses.preparationPoints) {
        draft.resources.preparationPoints = Math.max(
          0,
          draft.resources.preparationPoints + bonuses.preparationPoints,
        );
      }
      if (bonuses.destinyPoints) {
        draft.resources.destinyPoints = Math.max(
          0,
          draft.resources.destinyPoints + bonuses.destinyPoints,
        );
      }
    }

    if (effects.armorBonus) {
      draft.combatStats.armorBonusFromTalents += effects.armorBonus;
    }

    for (const grant of effects.skillRanks ?? []) {
      if (!grant.skillKey.trim()) continue;
      const normalizedRank = Math.max(0, Math.floor(grant.rank));
      const previousRank = draft.skills[grant.skillKey]?.rank ?? 0;
      if (normalizedRank > previousRank) {
        setV1SkillRank(draft.skills, grant.skillKey, normalizedRank);
      }
    }

    for (const grant of effects.skillChanceBonuses ?? []) {
      if (!grant.skillKey.trim() || !grant.amount) continue;
      draft.skillChanceBonusesByKey[grant.skillKey] =
        (draft.skillChanceBonusesByKey[grant.skillKey] ?? 0) + grant.amount;
    }

    for (const grant of effects.abilities ?? []) {
      if (!grant.abilityId.trim()) continue;
      const existingIndex = draft.abilities.abilities.findIndex(
        (entry) => entry.abilityId === grant.abilityId,
      );
      if (existingIndex >= 0) {
        draft.abilities.abilities[existingIndex].grantedBySourceIds =
          withAddedGrantSource(
            draft.abilities.abilities[existingIndex].grantedBySourceIds,
            sourceId,
          );
        continue;
      }
      draft.abilities.abilities.push({
        abilityId: grant.abilityId,
        bought: false,
        grantedBySourceIds: sourceId ? [sourceId] : [],
      });
    }

    if (effects.abilitySchoolUnlocks?.length) {
      const schoolSet = new Set(
        draft.abilities.unlockedClassAbilitySchools ?? [],
      );
      for (const schoolId of effects.abilitySchoolUnlocks) {
        if (!isAbilitySchoolId(schoolId)) continue;
        schoolSet.add(schoolId);
      }
      draft.abilities.unlockedClassAbilitySchools = Array.from(schoolSet);
    }

    for (const entry of effects.abilitySchoolCircleUnlocks ?? []) {
      if (!isAbilitySchoolId(entry.schoolId)) continue;
      const circle = Math.max(0, Math.floor(entry.circle));
      if (circle <= 0) continue;
      const previousCircle =
        draft.abilities.unlockedClassAbilityCircles[entry.schoolId] ?? 0;
      if (circle > previousCircle) {
        draft.abilities.unlockedClassAbilityCircles[entry.schoolId] = circle;
      }
    }

    const points = effects.pointsBonuses;
    if (points) {
      if (points.triumfBaseline) {
        draft.talentPointBonuses.triumfBaseline += points.triumfBaseline;
      }
      if (points.freeBasicPu) {
        draft.talentPointBonuses.freeBasicPu += points.freeBasicPu;
      }
      if (points.preparationPoints) {
        draft.resources.preparationPoints = Math.max(
          0,
          draft.resources.preparationPoints + points.preparationPoints,
        );
      }
    }
  });
