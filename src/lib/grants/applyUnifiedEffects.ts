import type { Character } from "@/types/character";
import {
  CHARACTERISTICS,
  type Characteristic,
  isAbilitySchoolId,
} from "@/types/enums";
import type { UnifiedGrantEffects } from "@/types/grants/unified";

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
): Character => {
  let next = { ...character };

  if (effects.statBonuses && Object.keys(effects.statBonuses).length > 0) {
    const characteristics = { ...next.characteristics };
    for (const [key, value] of Object.entries(effects.statBonuses)) {
      if (!CHARACTERISTICS.includes(key as Characteristic)) continue;
      const characteristic = key as Characteristic;
      const amount = value ?? 0;
      characteristics[characteristic] = {
        ...characteristics[characteristic],
        bonus: characteristics[characteristic].bonus + amount,
      };
    }
    next = { ...next, characteristics };
  }

  if (effects.resourceMaxBonuses) {
    const bonuses = effects.resourceMaxBonuses;
    const resources = { ...next.resources };

    if (bonuses.health) {
      resources.maxHealthBonus += bonuses.health;
      resources.health = {
        ...resources.health,
        current: Math.max(0, resources.health.current + bonuses.health),
      };
    }
    if (bonuses.energy) {
      resources.maxEnergyBonus += bonuses.energy;
      resources.energy = {
        ...resources.energy,
        current: Math.max(0, resources.energy.current + bonuses.energy),
      };
    }
    if (bonuses.stamina) {
      resources.maxStaminaBonus += bonuses.stamina;
      resources.stamina = {
        ...resources.stamina,
        current: Math.max(0, resources.stamina.current + bonuses.stamina),
      };
    }
    if (bonuses.preparationPoints) {
      resources.preparationPoints = Math.max(
        0,
        resources.preparationPoints + bonuses.preparationPoints,
      );
    }
    if (bonuses.destinyPoints) {
      resources.destinyPoints = Math.max(
        0,
        resources.destinyPoints + bonuses.destinyPoints,
      );
    }
    next = { ...next, resources };
  }

  if (effects.armorBonus) {
    next = {
      ...next,
      combatStats: {
        ...next.combatStats,
        armorBonusFromTalents:
          next.combatStats.armorBonusFromTalents + effects.armorBonus,
      },
    };
  }

  if (effects.skillRanks && effects.skillRanks.length > 0) {
    const skills = { ...next.skills };
    for (const grant of effects.skillRanks) {
      if (!grant.skillKey.trim()) continue;
      const normalizedRank = Math.max(0, Math.floor(grant.rank));
      const previousRank = skills[grant.skillKey]?.rank ?? 0;
      if (normalizedRank > previousRank) {
        skills[grant.skillKey] = { rank: normalizedRank };
      }
    }
    next = { ...next, skills };
  }

  if (effects.skillChanceBonuses && effects.skillChanceBonuses.length > 0) {
    const skillChanceBonusesByKey = { ...next.skillChanceBonusesByKey };
    for (const grant of effects.skillChanceBonuses) {
      if (!grant.skillKey.trim()) continue;
      if (!grant.amount) continue;
      skillChanceBonusesByKey[grant.skillKey] =
        (skillChanceBonusesByKey[grant.skillKey] ?? 0) + grant.amount;
    }
    next = { ...next, skillChanceBonusesByKey };
  }

  if (effects.abilities && effects.abilities.length > 0) {
    const abilities = [...next.abilities.abilities];
    for (const grant of effects.abilities) {
      if (!grant.abilityId.trim()) continue;
      const existingIndex = abilities.findIndex(
        (entry) => entry.abilityId === grant.abilityId,
      );
      if (existingIndex >= 0) {
        const existing = abilities[existingIndex];
        abilities[existingIndex] = {
          ...existing,
          grantedBySourceIds: withAddedGrantSource(
            existing.grantedBySourceIds,
            sourceId,
          ),
        };
      } else {
        abilities.push({
          abilityId: grant.abilityId,
          bought: false,
          grantedBySourceIds: sourceId ? [sourceId] : [],
        });
      }
    }
    next = {
      ...next,
      abilities: {
        ...next.abilities,
        abilities,
      },
    };
  }

  if (effects.abilitySchoolUnlocks && effects.abilitySchoolUnlocks.length > 0) {
    const schoolSet = new Set(next.abilities.unlockedClassAbilitySchools ?? []);
    for (const schoolId of effects.abilitySchoolUnlocks) {
      if (!isAbilitySchoolId(schoolId)) continue;
      schoolSet.add(schoolId);
    }
    next = {
      ...next,
      abilities: {
        ...next.abilities,
        unlockedClassAbilitySchools: Array.from(schoolSet),
      },
    };
  }

  if (
    effects.abilitySchoolCircleUnlocks &&
    effects.abilitySchoolCircleUnlocks.length > 0
  ) {
    const circles = { ...next.abilities.unlockedClassAbilityCircles };
    for (const entry of effects.abilitySchoolCircleUnlocks) {
      if (!isAbilitySchoolId(entry.schoolId)) continue;
      const circle = Math.max(0, Math.floor(entry.circle));
      if (circle <= 0) continue;
      const previousCircle = circles[entry.schoolId] ?? 0;
      if (circle > previousCircle) circles[entry.schoolId] = circle;
    }
    next = {
      ...next,
      abilities: {
        ...next.abilities,
        unlockedClassAbilityCircles: circles,
      },
    };
  }

  if (effects.pointsBonuses) {
    const points = effects.pointsBonuses;
    const talentPointBonuses = { ...next.talentPointBonuses };
    const resources = { ...next.resources };

    if (points.triumfBaseline) {
      talentPointBonuses.triumfBaseline += points.triumfBaseline;
    }
    if (points.freeBasicPu) {
      talentPointBonuses.freeBasicPu += points.freeBasicPu;
    }
    if (points.preparationPoints) {
      resources.preparationPoints = Math.max(
        0,
        resources.preparationPoints + points.preparationPoints,
      );
    }
    next = { ...next, talentPointBonuses, resources };
  }

  return next;
};
