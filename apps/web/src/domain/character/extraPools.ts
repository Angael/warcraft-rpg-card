/**
 * Why: every resource a character has beside Zdrowie, Energia, Gniew and Kondycja, as one list for the screens that
 * show them: the class resources the rules know (Triumf, Moc Runiczna), then the player's own.
 * Use in: the resource bars, the campaign rows and the renewal. A rule or an ability that pays with one of the known
 * ones uses its field (`resources.triumph`), never its name.
 * Keep out: icons and colours (components/shared/resourceVisuals), and what the resources regain (packages/campaign).
 */
import { chargeSource } from "@/domain/abilities/charges/charges";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import {
  CLASS_RESOURCES,
  type ClassResourceKey,
} from "@/domain/engine/classResources";
import type { Character } from "@/types/character";
import { type CustomField, customField } from "@wrpg/campaign";
import { isChargeId } from "@wrpg/handbook";

import type { CustomResource } from "@/types/schemas/resources";
interface PoolNumbers {
  label: string;
  current: number;
  max: number;
}
export type ClassResourcePool = PoolNumbers & { field: ClassResourceKey };
export type CustomPool = PoolNumbers & {
  field: CustomField;
  id: string;
  appearance: Pick<CustomResource, "icon" | "color">;
  /** A charge the handbook gives: the entry that says how it works. */
  sourceId?: string;
};

/** Class resources with the maximum the rules give now. */
export const classResourcePools = (
  character: Character,
): ClassResourcePool[] => {
  const derived = deriveCharacter(character).resources;
  return CLASS_RESOURCES.flatMap(({ key, name }) => {
    const own = character.resources[key];
    const rules = derived[key];
    return own && rules
      ? [
          {
            field: key,
            label: name,
            current: Math.min(own.current, rules.max),
            max: rules.max,
          },
        ]
      : [];
  });
};

export const customPools = (character: Character): CustomPool[] =>
  character.resources.custom.map(({ id, name, current, max, icon, color }) => ({
    ...(isChargeId(id) ? { sourceId: chargeSource(character, id) } : {}),
    appearance: { ...(icon ? { icon } : {}), ...(color ? { color } : {}) },
    id,
    field: customField(id),
    label: name,
    current,
    max,
  }));

export const extraPools = (
  character: Character,
): (ClassResourcePool | CustomPool)[] => [
  ...classResourcePools(character),
  ...customPools(character),
];
