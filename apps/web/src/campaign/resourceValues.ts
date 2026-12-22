/** Applies campaign edits to the live character model for the GM preview and the owner's sheet. */
import {
  updateDestinyPoints,
  updateOtherResource,
  updatePreparationPoints,
  updateTrackedResource,
} from "@/domain/character/mutations/resources";
import { refreshDerivedFields } from "@/domain/save/saveV2";
import type { Character } from "@/types/character";
import { EDIT_FIELDS, type ResourceValues } from "@wrpg/campaign";

const tracked = ["health", "energy", "rage", "stamina"] as const;

export function withResourceValues(
  character: Character,
  values: ResourceValues,
): Character {
  let next = character;
  for (const resource of tracked) {
    const current = values[resource];
    if (current !== undefined)
      next = updateTrackedResource(next, resource, { current });
  }
  if (values.destinyPoints !== undefined)
    next = updateDestinyPoints(next, values.destinyPoints);
  if (values.other !== undefined)
    next = updateOtherResource(next, { current: values.other });
  if (values.preparationPoints !== undefined)
    next = updatePreparationPoints(next, values.preparationPoints);
  if (values.pendingXp !== undefined)
    next = {
      ...next,
      experience: { ...next.experience, sessionRawXP: values.pendingXp },
    };
  return refreshDerivedFields(next);
}

/** Reads the edited fields and caps currents that can exceed the maximum on the sheet. */
export function appliedResourceValues(
  character: Character,
  values: ResourceValues,
): ResourceValues {
  const { resources } = character;
  const { energy, rage } = resources;
  // Energia or Gniew the character lacks stays out of the edit.
  const applied: Record<keyof ResourceValues, number | undefined> = {
    health: resources.health.current,
    energy: energy && Math.min(energy.current, energy.max),
    rage: rage && Math.min(rage.current, rage.max),
    stamina: Math.min(resources.stamina.current, resources.stamina.max),
    other: Math.min(resources.other.current, resources.other.max),
    destinyPoints: resources.destinyPoints,
    preparationPoints: Math.min(
      resources.preparationPoints,
      resources.maxPreparationPoints,
    ),
    pendingXp: character.experience.sessionRawXP,
  };
  const result: ResourceValues = {};
  for (const field of EDIT_FIELDS) {
    if (values[field] !== undefined) result[field] = applied[field];
  }
  return result;
}
