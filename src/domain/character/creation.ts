import type { SkillGrant } from "@/data/starting/classStartingData";
import {
  clampSkillRank,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  CLASS_ID,
  CLASS_PATH_ID,
  type Characteristic,
  type ClassId,
  type ClassPathId,
  RACE_ID,
  type RaceId,
} from "@/types/enums";
import type { UnifiedGrantEffects } from "@/types/grants/unified";

export const BASE_CHARACTERISTIC_POOL = [
  14, 16, 18, 18, 20, 20, 22, 22, 24,
] as const;

export const TESTED_RACE_IDS = new Set<RaceId>([
  RACE_ID.sethrakowie,
  RACE_ID.ludzie,
  RACE_ID.draenei,
]);

export const TESTED_CLASS_IDS = new Set<ClassId>([
  CLASS_ID.druid,
  CLASS_ID.wojownik,
  CLASS_ID.lotr,
]);

export const TESTED_CLASS_PATH_IDS = new Set<ClassPathId>([
  CLASS_PATH_ID.druid_druid_kla,
  CLASS_PATH_ID.wojownik_gladiator,
  CLASS_PATH_ID.lotr_truciciel,
]);

export const statLabel = (stat: string, bonus: number): string => {
  const name = CHARACTERISTIC_NAMES[stat as Characteristic] ?? stat;
  const sign = bonus >= 0 ? "+" : "";
  return `${stat} (${name}) ${sign}${bonus}`;
};

export const createInitialBaseCharacteristics = (
  isDevMode: boolean,
): Record<Characteristic, number | null> =>
  Object.fromEntries(
    CHARACTERISTICS.map((characteristic, index) => [
      characteristic,
      isDevMode ? BASE_CHARACTERISTIC_POOL[index] : null,
    ]),
  ) as Record<Characteristic, number | null>;

export const buildValueCountMap = (
  values: readonly (number | null)[],
): Map<number, number> => {
  const counts = new Map<number, number>();
  for (const value of values) {
    if (value === null) continue;
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return counts;
};

export const getBaseValueOptions = (
  characteristic: Characteristic,
  baseCharacteristics: Record<Characteristic, number | null>,
  basePoolCounts: ReadonlyMap<number, number>,
  baseAssignedCounts: ReadonlyMap<number, number>,
): Array<{ value: string; label: string }> => {
  const currentValue = baseCharacteristics[characteristic];

  return [...basePoolCounts.entries()]
    .map(([value, totalCount]) => {
      const assignedCount = baseAssignedCounts.get(value) ?? 0;
      const reservedByCurrent = currentValue === value ? 1 : 0;
      const available = totalCount - (assignedCount - reservedByCurrent);
      return { value, available };
    })
    .filter((entry) => entry.available > 0)
    .sort((a, b) => a.value - b.value)
    .map((entry) => ({
      value: String(entry.value),
      label:
        entry.available > 1
          ? `${entry.value} (${entry.available}x)`
          : String(entry.value),
    }));
};

export const mapSkillRanks = (
  characterSkills: Record<string, { rank: number }>,
  skills: SkillGrant[],
): NonNullable<UnifiedGrantEffects["skillRanks"]> =>
  skills
    .map((entry) => {
      const reference = getSkillReferenceByName(entry.name);
      if (!reference) return null;
      const rank = clampSkillRank(reference, entry.rank);
      const previousRank = characterSkills[reference.key]?.rank ?? 0;
      if (rank <= previousRank) return null;
      return { skillKey: reference.key, rank, previousRank };
    })
    .filter(
      (
        entry,
      ): entry is { skillKey: string; rank: number; previousRank: number } =>
        Boolean(entry?.skillKey),
    );
