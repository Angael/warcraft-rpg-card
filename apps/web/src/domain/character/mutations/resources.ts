/**
 * Why: character mutations for resources (current/max values, energy name,
 * other resource) and the sheet's skill rank purchase (#35: bought levels
 * chosen by the engine).
 * Use in: the character store actions (re-exported from ../mutations.ts).
 * Keep out: rank and resource maths (domain/engine, lib/calculations).
 */
import {
  normalizeHealthCurrentValue,
  normalizeNonNegativeValue,
  normalizeResourceValue,
} from "@/domain/character/characterValues";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { levelsForRank, maxRank } from "@/domain/engine/skills";
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import type { Resource } from "@/types/schemas";
import { produce } from "immer";

export type TrackedResourceKey = "health" | "energy" | "secondPool" | "stamina";

export const updateTrackedResource = (
  character: Character,
  resource: TrackedResourceKey,
  updates: Partial<Resource>,
): Character => {
  const normalizedUpdates: Partial<Resource> = { ...updates };
  const currentMax =
    updates.max !== undefined
      ? normalizeResourceValue(updates.max)
      : (deriveCharacter(character).resources[resource]?.max ?? 0);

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
    // Only a character with both pools has a second one.
    const target = draft.resources[resource];
    if (target) Object.assign(target, normalizedUpdates);
  });
};

export const updatePreparationPoints = (
  character: Character,
  points: number,
): Character => {
  const normalizedPoints = normalizeResourceValue(points);
  const maxPoints = normalizeNonNegativeValue(
    deriveCharacter(character).resources.preparationPoints.max,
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
    deriveCharacter(character).resources.destinyPoints.max,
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

/**
 * Whether the extra resource is the player's own one. The class resource (Triumf) sits in the same slot,
 * but its maximum comes from the rules.
 */
export const isCustomOtherResource = (character: Character): boolean => {
  const { name, max } = character.resources.other;
  const key = (text = "") => text.trim().toLocaleLowerCase("pl-PL");
  return (
    key(name) !== "" &&
    max > 0 &&
    key(name) !== key(deriveCharacter(character).resources.classResource.name)
  );
};

/**
 * Sets a skill's PU-bought rank. The engine decides which levels that buys or
 * sells (#35 decision 2) and the entry stores them as `boughtLevels`; `rank`
 * keeps the resulting rank for code that still reads the v1 value (stamina
 * maximum until the resources area, older open tabs).
 */
export const setSkillRank = (
  character: Character,
  key: string,
  rank: number,
): Character => {
  const reference = getSkillReferenceByKey(key);
  if (!reference) return character;
  const skill = deriveCharacter(character).skills[reference.id];
  if (!skill) return character;
  const next = levelsForRank(skill, maxRank(reference), rank);
  return produce(character, (draft) => {
    draft.skills[key] = {
      rank: next.baseRank,
      boughtLevels: next.boughtLevels,
    };
  });
};

/**
 * A higher destiny maximum (GM bonus, new ability, level) refills the points.
 * Both characters must have fresh derived fields.
 */
export const refillRaisedDestiny = (
  previous: Character,
  next: Character,
): Character => {
  const { maxDestinyPoints } = next.resources;
  return maxDestinyPoints > previous.resources.maxDestinyPoints
    ? {
        ...next,
        resources: { ...next.resources, destinyPoints: maxDestinyPoints },
      }
    : next;
};
