/**
 * Why: manual edits are additive modifiers (#35 decision 1). The sheet's
 * typed-in values (characteristic equipment/temporary columns, GM bonuses to
 * resource maxima) are written here as modifiers, never as stored totals.
 * Use in: store actions behind the characteristic grid and GmBonusDialog.
 * Keep out: calculation (derive), the derived caches (refilled on hydration).
 */
import { equipmentModifiers } from "@/domain/character/backpackBonuses";
import { EQUIPMENT_MODIFIER_SOURCE } from "@/domain/save/saveV2";
import type { Character } from "@/types/character";
import type { Characteristic } from "@/types/enums";
import type { EngineModifier } from "@/types/modifiers";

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

/**
 * Sets a characteristic's equipment (permanent) or temporary column to
 * `total`: the column's own modifier takes the difference to the other
 * modifiers in that column.
 */
export const setCharacteristicColumn = (
  character: Character,
  stat: Characteristic,
  column: "equipment" | "temporary",
  total: number,
): Character => {
  const temporary = column === "temporary";
  const id = `${column}:${stat}`;
  const inColumn = (modifier: EngineModifier) =>
    modifier.id !== id &&
    modifier.target.kind === "characteristic" &&
    modifier.target.stat === stat &&
    modifier.temporary === temporary &&
    (temporary || modifier.source === EQUIPMENT_MODIFIER_SOURCE);
  const others = [
    ...(character.modifiers ?? []),
    ...equipmentModifiers(character),
  ]
    .filter(inColumn)
    .reduce((sum, modifier) => sum + modifier.amount, 0);
  return withModifier(
    character,
    {
      id,
      target: { kind: "characteristic", stat },
      source: temporary ? "temporary" : EQUIPMENT_MODIFIER_SOURCE,
      label: temporary ? "Tymczasowe" : "Ekwipunek",
      temporary,
      freeFromGm: false,
    },
    (Number.isFinite(total) ? total : 0) - others,
  );
};

/** Maxima the GM can raise (or lower) from the sidebar. */
export type GmBonusResource = "health" | "energy" | "stamina" | "destinyPoints";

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
