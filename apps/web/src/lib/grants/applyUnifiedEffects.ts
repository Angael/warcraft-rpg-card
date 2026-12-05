/**
 * Why: the one-off actions a gained grant performs (#35): "+N max Health" also adds N current Health once, "+1 Punkt Przygotowania" adds one current point; everything derived (bonuses, maxima, ranks, abilities, books, PU) comes from derive() and is never written here.
 * Use in: path, talent, creation and quest reward application flows.
 * Keep out: grant source lookup policy, derived values, UI behavior.
 */
import type { Character } from "@/types/character";
import type { UnifiedGrantEffects } from "@/types/grants/unified";
import { produce } from "immer";

const raised = (current: number, amount: number | undefined) =>
  Math.max(0, current + (amount ?? 0));

/** Applies the one-off current-resource changes of a gained grant. */
export const applyUnifiedGrantEffectsToCharacter = (
  character: Character,
  effects: UnifiedGrantEffects,
  _sourceId: string,
): Character => {
  const bonuses = effects.resourceMaxBonuses;
  const prepPoints = effects.pointsBonuses?.preparationPoints;
  if (!bonuses && !prepPoints) return character;
  return produce(character, (draft) => {
    const { resources } = draft;
    if (bonuses?.health) {
      resources.health.current = raised(
        resources.health.current,
        bonuses.health,
      );
    }
    if (bonuses?.energy) {
      resources.energy.current = raised(
        resources.energy.current,
        bonuses.energy,
      );
    }
    if (bonuses?.stamina) {
      resources.stamina.current = raised(
        resources.stamina.current,
        bonuses.stamina,
      );
    }
    if (bonuses?.preparationPoints) {
      resources.preparationPoints = raised(
        resources.preparationPoints,
        bonuses.preparationPoints,
      );
    }
    if (bonuses?.destinyPoints) {
      resources.destinyPoints = raised(
        resources.destinyPoints,
        bonuses.destinyPoints,
      );
    }
    if (prepPoints) {
      resources.preparationPoints = raised(
        resources.preparationPoints,
        prepPoints,
      );
    }
  });
};
