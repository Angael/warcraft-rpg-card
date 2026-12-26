import {
  RESOURCE_VISUALS,
  customVisual,
} from "@/components/shared/resourceVisuals";
import { classResourcePools, customPools } from "@/domain/character/extraPools";
/**
 * Why: the resources of a character or creature as the campaign screens show them: the same icons, colours
 * and rules text as the bars on the owner's sheet.
 * Use in: ParticipantRow and PartySheetDialog, with ResourceValue.
 * Keep out: applying an edit to a save (resourceValues, packages/campaign).
 */
import { hasHealth } from "@/domain/character/vital";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { poolHint } from "@/lib/poolHint";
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
  color?: string;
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

/** A mount or summoned creature stops at zero. */
export const COMPANION_HEALTH: ResourceFace = {
  ...HEALTH,
  canBeNegative: false,
};

/** What a fight needs, always in this order and first the pool that hits take from; class resources and the player's own only when there are any. */
export const combatResources = (character: Character): CharacterResource[] => {
  const { health, energy, rage, stamina } = character.resources;
  return [
    ...(hasHealth(character.resources)
      ? [{ key: "health" as const, ...HEALTH, ...health }]
      : []),
    ...(energy
      ? [
          {
            key: "energy" as const,
            ...RESOURCE_VISUALS.energy,
            label: "Energia",
            hint: poolHint(character, "energy"),
            ...energy,
          },
        ]
      : []),
    ...(rage
      ? [
          {
            key: "rage" as const,
            ...RESOURCE_VISUALS.rage,
            label: "Gniew",
            hint: poolHint(character, "rage"),
            ...rage,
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
    ...classResourcePools(character).map(({ field, ...pool }) => ({
      key: field,
      ...RESOURCE_VISUALS[field],
      ...pool,
    })),
    ...customPools(character).map(
      ({ field, label, current, max, appearance }) => ({
        key: field,
        ...customVisual(appearance),
        label,
        current,
        max,
      }),
    ),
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
