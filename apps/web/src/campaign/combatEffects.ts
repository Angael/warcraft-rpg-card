/**
 * Why: a character's own effects (states, buffs with the time left) and counters from its saved fight state,
 * named from the handbook: what the player manages in FightPanel and what the others in the campaign see.
 * Use in: FightPanel, CombatEffectMarks (TurnDock queue rows, ParticipantRow).
 * Keep out: changing the state (packages/campaign combat), UI.
 */
import { effectLeftText } from "@/components/abilities/abilityUse";
import { handbookNameOf } from "@/domain/engine/handbookUnlocks";
import type { CombatState } from "@wrpg/campaign";
import { HANDBOOK_COMBAT, HANDBOOK_ENTRIES, usesKey } from "@wrpg/handbook";

const ENTRY_NAMES = new Map(
  HANDBOOK_ENTRIES.map((entry) => [entry.id, entry.name]),
);
const nameOf = (id: string) => handbookNameOf(id) ?? ENTRY_NAMES.get(id) ?? id;

/** An effect the character has on, as the panel lists it. */
export interface OwnEffect {
  entryId: string;
  name: string;
  /** "2 tury", "do końca walki"; undefined = until ended. */
  left?: string;
  /** Turns left, when it counts turns (a local "Koniec tury" counts them down). */
  turns?: number;
  canLeave: boolean;
}
export interface OwnCounter {
  key: string;
  name: string;
  value: number;
  max?: number;
}

/** The character's effects and counters from its fight state, named from the handbook. */
export const ownCombat = (
  battle: CombatState,
): { effects: OwnEffect[]; counters: OwnCounter[] } => ({
  effects: battle.active.map((effect) => ({
    entryId: effect.entryId,
    name: nameOf(effect.entryId),
    left: effectLeftText(effect),
    ...(effect.turnsLeft === undefined ? {} : { turns: effect.turnsLeft }),
    canLeave: !HANDBOOK_COMBAT[effect.entryId]?.effect?.noManualExit,
  })),
  // Use counts (`combat.uses`) are shown on the use button, not as counters.
  counters: Object.entries(battle.counters).flatMap(([key, value]) => {
    const cut = key.lastIndexOf("#");
    const def = HANDBOOK_COMBAT[key.slice(0, cut)]?.counters?.find(
      ({ id }) => id === key.slice(cut + 1),
    );
    if (key === usesKey(key.slice(0, cut))) return [];
    return [
      { key, name: def?.name ?? key.slice(cut + 1), value, max: def?.max },
    ];
  }),
});

/** One short line: "Stan bitewny 2 tury · Napięcie 2/3". */
export const combatEffectsText = (battle: CombatState): string => {
  const { effects, counters } = ownCombat(battle);
  return [
    ...effects.map((effect) =>
      effect.left ? `${effect.name} ${effect.left}` : effect.name,
    ),
    ...counters.map(
      (counter) =>
        `${counter.name} ${counter.value}${counter.max === undefined ? "" : `/${counter.max}`}`,
    ),
  ].join(" · ");
};
