import {
  getMinGrantedSkillRank,
  normalizeHealthCurrentValue,
  normalizeNonNegativeValue,
  normalizeResourceValue,
} from "@/domain/character/persistence";
import {
  getMaxRankForLevel,
  getSkillReferenceByKey,
} from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import type { Resource } from "@/types/schemas";
import { produce } from "immer";

type TrackedResourceKey = "health" | "energy" | "stamina";

export const updateTrackedResource = (
  character: Character,
  resource: TrackedResourceKey,
  updates: Partial<Resource>,
): Character => {
  const normalizedUpdates: Partial<Resource> = { ...updates };
  const currentMax =
    updates.max !== undefined
      ? normalizeResourceValue(updates.max)
      : character.resources[resource].max;

  if (updates.current !== undefined) {
    normalizedUpdates.current =
      resource === "health"
        ? normalizeHealthCurrentValue(updates.current, currentMax)
        : normalizeResourceValue(updates.current);
  }

  if (updates.max !== undefined) {
    normalizedUpdates.max = currentMax;
  }

  return produce(character, (draft) => {
    Object.assign(draft.resources[resource], normalizedUpdates);
  });
};

export const updatePreparationPoints = (
  character: Character,
  points: number,
): Character => {
  const normalizedPoints = normalizeResourceValue(points);
  const maxPoints = normalizeNonNegativeValue(
    character.resources.maxPreparationPoints,
  );

  return produce(character, (draft) => {
    draft.resources.preparationPoints = Math.min(normalizedPoints, maxPoints);
  });
};

export const updateDestinyPoints = (
  character: Character,
  points: number,
): Character => {
  const normalizedPoints = normalizeResourceValue(points);
  const maxPoints = normalizeNonNegativeValue(
    character.resources.maxDestinyPoints,
  );

  return produce(character, (draft) => {
    draft.resources.destinyPoints = Math.min(normalizedPoints, maxPoints);
  });
};

export const updateEnergyResourceName = (
  character: Character,
  name: string,
): Character => {
  const trimmedName = name.trim();
  const nextName = trimmedName.length > 0 ? trimmedName : "Energia";
  const shouldResetCurrentToZero =
    nextName.toLocaleLowerCase("pl-PL") === "gniew";

  return produce(character, (draft) => {
    draft.resources.energyName = nextName;
    if (shouldResetCurrentToZero) {
      draft.resources.energy.current = 0;
    }
  });
};

export const updateOtherResource = (
  character: Character,
  updates: Partial<{ name: string; current: number; max: number }>,
): Character =>
  produce(character, (draft) => {
    Object.assign(draft.resources.other, updates);
  });

export const setSkillRank = (
  character: Character,
  key: string,
  rank: number,
): Character => {
  const reference = getSkillReferenceByKey(key);
  if (!reference) return character;

  const minGrantedRank = getMinGrantedSkillRank(character.grantLedger, key);
  const maxRank = Math.max(
    minGrantedRank,
    getMaxRankForLevel(reference.category, character.experience.level),
  );
  const normalizedRank = Math.max(
    minGrantedRank,
    Math.min(maxRank, Math.max(0, Math.floor(Number(rank) || 0))),
  );

  return produce(character, (draft) => {
    draft.skills[key] = { rank: normalizedRank };
  });
};
