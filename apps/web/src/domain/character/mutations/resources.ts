/**
 * Why: character mutations for resources (current/max values, the player's
 * own ones) and the sheet's skill rank purchase (#35: bought levels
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

export type TrackedResourceKey =
  | "health"
  | "energy"
  | "rage"
  | "stamina"
  | "triumph"
  | "runicPower";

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
    // Class resources are only there when the character has them.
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

/** Sets the value of one of the player's own resources. */
export const updateCustomResource = (
  character: Character,
  id: string,
  current: number,
): Character => ({
  ...character,
  resources: {
    ...character.resources,
    custom: character.resources.custom.map((resource) =>
      resource.id === id
        ? {
            ...resource,
            current: Math.min(normalizeResourceValue(current), resource.max),
          }
        : resource,
    ),
  },
});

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
