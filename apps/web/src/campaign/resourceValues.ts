/** Applies campaign edits to the live character model for the GM preview and the owner's sheet. */
import { formulaValuesOf } from "@/domain/character/formulaValues";
import { updateCompanion } from "@/domain/character/mutations/companions";
import {
  updateCustomResource,
  updateDestinyPoints,
  updatePreparationPoints,
  updateTrackedResource,
} from "@/domain/character/mutations/resources";
import {
  companionHealth,
  companionView,
  savedHealth,
} from "@/domain/companions/companionStats";
import { refreshDerivedFields } from "@/domain/save/saveV2";
import type { Character } from "@/types/character";
import {
  type KnownField,
  type ResourceValues,
  companionIdOf,
  customIdOf,
  editedFields,
  gmPuOf,
  withGmPu,
} from "@wrpg/campaign";

const tracked = [
  "health",
  "energy",
  "rage",
  "stamina",
  "triumph",
  "runicPower",
] as const;

const companionHealthOf = (character: Character, id: string) => {
  const companion = character.companions.find((entry) => entry.id === id);
  return (
    companion &&
    companionHealth(
      companion,
      companionView(companion),
      formulaValuesOf(character),
    )
  );
};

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
  for (const [field, value] of editedFields(values)) {
    const id = customIdOf(field);
    if (id) next = updateCustomResource(next, id, value);
    const companionId = companionIdOf(field);
    const health = companionId && companionHealthOf(next, companionId);
    if (health)
      next = updateCompanion(next, companionId, {
        health: savedHealth(value, health.max),
      });
  }
  if (values.preparationPoints !== undefined)
    next = updatePreparationPoints(next, values.preparationPoints);
  if (values.pendingXp !== undefined)
    next = {
      ...next,
      experience: { ...next.experience, sessionRawXP: values.pendingXp },
    };
  if (values.gmPu !== undefined)
    next = { ...next, extraPu: withGmPu(next.extraPu, values.gmPu) };
  return refreshDerivedFields(next);
}

/** Reads the edited fields and caps currents that can exceed the maximum on the sheet. */
export function appliedResourceValues(
  character: Character,
  values: ResourceValues,
): ResourceValues {
  const { resources } = character;
  const { energy, rage, triumph, runicPower } = resources;
  // A pool the character lacks stays out of the edit.
  const applied: Record<KnownField, number | undefined> = {
    health: resources.health.current,
    energy: energy && Math.min(energy.current, energy.max),
    rage: rage && Math.min(rage.current, rage.max),
    stamina: Math.min(resources.stamina.current, resources.stamina.max),
    triumph: triumph?.current,
    runicPower: runicPower?.current,
    destinyPoints: resources.destinyPoints,
    preparationPoints: Math.min(
      resources.preparationPoints,
      resources.maxPreparationPoints,
    ),
    pendingXp: character.experience.sessionRawXP,
    gmPu: gmPuOf(character.extraPu),
  };
  const result: ResourceValues = {};
  for (const [field] of editedFields(values)) {
    const id = customIdOf(field);
    const companionId = companionIdOf(field);
    result[field] = id
      ? resources.custom.find((resource) => resource.id === id)?.current
      : companionId
        ? companionHealthOf(character, companionId)?.current
        : applied[field as KnownField];
  }
  return result;
}
