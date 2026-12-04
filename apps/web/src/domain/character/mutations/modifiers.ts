/**
 * Why: manual edits are additive modifiers (#35 decision 1). The sheet's
 * typed-in values (characteristic equipment/temporary columns, the sidebar's
 * maxima) are written here as modifiers, never as stored totals.
 * Use in: store actions behind the characteristic grid and resource editor.
 * Keep out: calculation (derive), the derived caches (refilled on hydration).
 */
import { EQUIPMENT_MODIFIER_SOURCE } from "@/domain/save/saveV2";
import type { Character } from "@/types/character";
import type { Characteristic } from "@/types/enums";
import type { EngineModifier, ModifierTarget } from "@/types/modifiers";

const MANUAL_LABEL = "Ręczna zmiana";
export const MANUAL_MODIFIER_SOURCE = "manual";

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
  const others = (character.modifiers ?? [])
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

/** Adds `delta` to the manual modifier of a target (one per target). */
export const adjustManualModifier = (
  character: Character,
  target: ModifierTarget,
  delta: number,
): Character => {
  if (!delta || !Number.isFinite(delta)) return character;
  const key =
    target.kind === "resourceMax"
      ? `resourceMax:${target.resource}`
      : target.kind === "characteristic"
        ? `characteristic:${target.stat}`
        : target.kind === "skill"
          ? `skill:${target.skillKey}:${target.aspect}`
          : target.kind === "points"
            ? `points:${target.pool}`
            : target.kind;
  const id = `manual:${key}`;
  const current =
    (character.modifiers ?? []).find((modifier) => modifier.id === id)
      ?.amount ?? 0;
  return withModifier(
    character,
    {
      id,
      target,
      source: MANUAL_MODIFIER_SOURCE,
      label: MANUAL_LABEL,
      temporary: false,
      freeFromGm: false,
    },
    current + delta,
  );
};
