/**
 * Why: manual edits are additive modifiers (#35 decision 1). The sheet's
 * typed-in values (temporary characteristic changes, GM bonuses to
 * resource maxima) are written here as modifiers, never as stored totals.
 * Use in: store actions behind the characteristic grid and GmBonusDialog.
 * Keep out: calculation (derive), the derived caches (refilled on hydration).
 */

import type { Character } from "@/types/character";
import type { Characteristic } from "@/types/enums";
import type { EngineModifier } from "@/types/modifiers";
import { TRACKED_RESOURCE_KEYS } from "@wrpg/campaign";

const withModifier = (
  character: Character,
  base: Omit<EngineModifier, "amount">,
  amount: number,
): Character => {
  const others = (character.modifiers ?? []).filter(
    (modifier) => modifier.id !== base.id,
  );
  return {
    ...character,
    modifiers: amount ? [...others, { ...base, amount }] : others,
  };
};

/** Preserve other temporary grants when the player edits their total. */
export function setTemporaryCharacteristic(
  character: Character,
  stat: Characteristic,
  total: number,
) {
  const id = `temporary:${stat}`;
  const others = (character.modifiers ?? [])
    .filter(
      (m) =>
        m.id !== id &&
        m.temporary &&
        m.target.kind === "characteristic" &&
        m.target.stat === stat,
    )
    .reduce((sum, m) => sum + m.amount, 0);
  return withModifier(
    character,
    {
      id,
      target: { kind: "characteristic", stat },
      source: "temporary",
      label: "Tymczasowe",
      temporary: true,
      freeFromGm: false,
    },
    (Number.isFinite(total) ? total : 0) - others,
  );
}
/** Maxima the GM can raise (or lower) from the sidebar. */
export const GM_BONUS_RESOURCES = [
  ...TRACKED_RESOURCE_KEYS,
  "destinyPoints",
] as const;
export type GmBonusResource = (typeof GM_BONUS_RESOURCES)[number];

const isMaxModifierOf = (
  modifier: EngineModifier,
  resource: GmBonusResource,
): boolean =>
  modifier.target.kind === "resourceMax" &&
  modifier.target.resource === resource;

/** Everything added to a maximum outside the rules, older hand edits included. */
export const resourceMaxBonus = (
  character: Character,
  resource: GmBonusResource,
): number =>
  (character.modifiers ?? [])
    .filter((modifier) => isMaxModifierOf(modifier, resource))
    .reduce((sum, modifier) => sum + modifier.amount, 0);

/**
 * Sets the whole bonus on a maximum as one GM modifier, replacing older hand
 * edits of it. An unchanged bonus keeps its modifiers and their sources.
 */
export const setResourceMaxBonus = (
  character: Character,
  resource: GmBonusResource,
  bonus: number,
): Character => {
  const amount = Number.isFinite(bonus) ? Math.trunc(bonus) : 0;
  if (amount === resourceMaxBonus(character, resource)) return character;
  return withModifier(
    {
      ...character,
      modifiers: (character.modifiers ?? []).filter(
        (modifier) => !isMaxModifierOf(modifier, resource),
      ),
    },
    {
      id: `gm:resourceMax:${resource}`,
      target: { kind: "resourceMax", resource },
      source: "gm",
      label: "Bonus od MG",
      temporary: false,
      freeFromGm: true,
    },
    amount,
  );
};
