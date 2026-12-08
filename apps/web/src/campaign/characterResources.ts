/**
 * Why: a character's resources as the campaign screens show them (name, colour, numbers), and the GM's new
 * numbers as the edit the API takes: a maximum is saved as a bonus on top of the rules.
 * Use in: ParticipantRow and PartySheetDialog, with ResourceValue.
 * Keep out: applying an edit to a save (resourceValues, packages/campaign).
 */
import { isCustomOtherResource } from "@/domain/character/mutations";
import type { Character } from "@/types/character";
import type { Tone } from "@/ui";
import type { ResourceValues } from "@wrpg/campaign";
import { maxBonusFor } from "./resourceValues";

export type ResourceKey =
  | "health"
  | "energy"
  | "stamina"
  | "other"
  | "destinyPoints";

export interface ResourceNumbers {
  current: number;
  max: number;
}

export interface CharacterResource extends ResourceNumbers {
  key: ResourceKey;
  label: string;
  tone: Tone;
  /** The maximum comes from the rules alone. */
  fixedMax?: boolean;
}

/** What a fight needs, always in this order; the extra resource only when the character has one. */
export const combatResources = (character: Character): CharacterResource[] => {
  const { health, energy, energyName, stamina, other } = character.resources;
  const resources: CharacterResource[] = [
    { key: "health", label: "Zdrowie", tone: "danger", ...health },
    {
      key: "energy",
      label: energyName.trim() || "Energia",
      tone: "info",
      ...energy,
    },
    { key: "stamina", label: "Kondycja", tone: "warning", ...stamina },
  ];
  if (other.name.trim() && other.max > 0)
    resources.push({
      key: "other",
      label: other.name,
      tone: "magic",
      current: other.current,
      max: other.max,
      fixedMax: !isCustomOtherResource(character),
    });
  return resources;
};

export const destinyResource = ({
  resources,
}: Character): CharacterResource => ({
  key: "destinyPoints",
  label: "Przeznaczenie",
  tone: "accent",
  current: resources.destinyPoints,
  max: resources.maxDestinyPoints,
});

export const resourceEdit = (
  character: Character,
  { key, max: oldMax }: CharacterResource,
  { current, max }: ResourceNumbers,
): ResourceValues => ({
  [key]: current,
  ...(max === oldMax
    ? {}
    : key === "other"
      ? { otherMax: max }
      : { [`${key}MaxBonus`]: maxBonusFor(character, key, max) }),
});
