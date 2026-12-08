/** Applies campaign edits to the live character model for the GM preview and the owner's sheet. */
import {
  type GmBonusResource,
  resourceMaxBonus,
  setResourceMaxBonus,
} from "@/domain/character/mutations/modifiers";
import {
  updateDestinyPoints,
  updateOtherResource,
  updateTrackedResource,
} from "@/domain/character/mutations/resources";
import { refreshDerivedFields } from "@/domain/save/saveV2";
import type { Character } from "@/types/character";
import { RESOURCE_FIELDS, type ResourceValues } from "@wrpg/campaign";

const tracked = ["health", "energy", "stamina"] as const;
const bonusResources = [...tracked, "destinyPoints"] as const;

export function withResourceValues(
  character: Character,
  values: ResourceValues,
): Character {
  let next = character;
  for (const resource of bonusResources) {
    const bonus = values[`${resource}MaxBonus`];
    if (bonus !== undefined) next = setResourceMaxBonus(next, resource, bonus);
  }
  if (values.otherMax !== undefined) {
    next = updateOtherResource(next, { max: values.otherMax });
  }
  for (const resource of tracked) {
    const current = values[resource];
    if (current !== undefined)
      next = updateTrackedResource(next, resource, { current });
  }
  if (values.destinyPoints !== undefined)
    next = updateDestinyPoints(next, values.destinyPoints);
  if (values.other !== undefined)
    next = updateOtherResource(next, { current: values.other });
  return refreshDerivedFields(next);
}

const maximum = (
  { resources }: Character,
  resource: GmBonusResource,
): number =>
  resource === "destinyPoints"
    ? resources.maxDestinyPoints
    : resources[resource].max;

export const maxBonusFor = (
  character: Character,
  resource: GmBonusResource,
  max: number,
): number =>
  resourceMaxBonus(character, resource) + max - maximum(character, resource);

/** Reads the edited fields and caps currents that can exceed the maximum on the sheet. */
export function appliedResourceValues(
  character: Character,
  values: ResourceValues,
): ResourceValues {
  const { resources } = character;
  const applied: Record<keyof ResourceValues, number> = {
    health: resources.health.current,
    energy: Math.min(resources.energy.current, resources.energy.max),
    stamina: Math.min(resources.stamina.current, resources.stamina.max),
    other: Math.min(resources.other.current, resources.other.max),
    destinyPoints: resources.destinyPoints,
    healthMaxBonus: resourceMaxBonus(character, "health"),
    energyMaxBonus: resourceMaxBonus(character, "energy"),
    staminaMaxBonus: resourceMaxBonus(character, "stamina"),
    destinyPointsMaxBonus: resourceMaxBonus(character, "destinyPoints"),
    otherMax: resources.other.max,
  };
  const result: ResourceValues = {};
  for (const field of RESOURCE_FIELDS) {
    if (values[field] !== undefined) result[field] = applied[field];
  }
  return result;
}
