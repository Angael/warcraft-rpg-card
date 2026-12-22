/**
 * Why: the resources of a character or creature as the campaign screens show them: the same icons, colours
 * and rules text as the bars on the owner's sheet.
 * Use in: ParticipantRow and PartySheetDialog, with ResourceValue.
 * Keep out: applying an edit to a save (resourceValues, packages/campaign).
 */
import {
  RESOURCE_VISUALS,
  mainPoolKey,
  resourceKeyOf,
} from "@/components/shared/resourceVisuals";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { poolHints } from "@/lib/poolHints";
import type { Character } from "@/types/character";
import type { Tone } from "@/ui";
import type { ResourceField } from "@wrpg/campaign";
import { Clover, type LucideIcon } from "lucide-react";

export interface ResourceNumbers {
  current: number;
  max: number;
}

/** How a resource looks, whatever its numbers. */
export interface ResourceFace {
  label: string;
  icon: LucideIcon;
  tone: Tone;
  /** What it is, from the handbook. A resource the player named has none. */
  hint?: string;
  /** Only health goes below zero. */
  canBeNegative?: boolean;
}

export interface CharacterResource extends ResourceFace, ResourceNumbers {
  key: ResourceField;
}

export const HEALTH: ResourceFace = {
  ...RESOURCE_VISUALS.health,
  label: "Zdrowie",
  hint: GAME_TOOLTIPS.zycie,
  canBeNegative: true,
};

/** What a fight needs, always in this order; the extra resource only when the character has one. */
export const combatResources = (character: Character): CharacterResource[] => {
  const { health, energy, energyName, secondPool, stamina, other } =
    character.resources;
  const hints = poolHints(character);
  return [
    { key: "health", ...HEALTH, ...health },
    {
      key: "energy",
      ...RESOURCE_VISUALS[mainPoolKey(energyName)],
      label: energyName.trim() || "Energia",
      hint: hints.main,
      ...energy,
    },
    ...(secondPool
      ? [
          {
            key: "secondPool" as const,
            ...RESOURCE_VISUALS[mainPoolKey(secondPool.name)],
            label: secondPool.name,
            hint: hints.second,
            current: secondPool.current,
            max: secondPool.max,
          },
        ]
      : []),
    {
      key: "stamina",
      ...RESOURCE_VISUALS.stamina,
      label: "Kondycja",
      hint: GAME_TOOLTIPS.kondycja,
      ...stamina,
    },
    ...(other.name.trim() && other.max > 0
      ? [
          {
            key: "other" as const,
            ...RESOURCE_VISUALS[resourceKeyOf(other.name)],
            label: other.name,
            current: other.current,
            max: other.max,
          },
        ]
      : []),
  ];
};

export const destinyResource = ({
  resources,
}: Character): CharacterResource => ({
  key: "destinyPoints",
  label: "Przeznaczenie",
  icon: Clover,
  tone: "accent",
  hint: GAME_TOOLTIPS.punktyPrzeznaczenia,
  current: resources.destinyPoints,
  max: resources.maxDestinyPoints,
});

/** Only shown: the GM has no edit for it. */
export const preparationResource = ({
  resources,
}: Character): ResourceFace & ResourceNumbers => ({
  ...RESOURCE_VISUALS.preparation,
  label: "Przygotowanie",
  hint: GAME_TOOLTIPS.punktyPrzygotowania,
  current: resources.preparationPoints,
  max: resources.maxPreparationPoints,
});
