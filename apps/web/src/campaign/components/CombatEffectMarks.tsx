/**
 * Why: another character's own effects (states, buffs, with the time left) and counters, read-only, so the GM and
 * the other players see what is on without opening the sheet. Same marks as the player's own in FightPanel.
 * Use in: ParticipantRow (with the statuses). The TurnDock's queue rows use the one-line `combatEffectsText`.
 * Keep out: ending an effect (the owner does it in FightPanel).
 */
import type { CombatState } from "@wrpg/campaign";
import { ownCombat } from "../combatEffects";
import s from "./FightPanel.module.css";
import { EffectMark } from "./StatusMark";

export function CombatEffectMarks({ battle }: { battle: CombatState }) {
  const { effects, counters } = ownCombat(battle);
  return (
    <>
      {effects.map((effect) => (
        <EffectMark key={effect.entryId} tone="accent">
          {effect.name}
          <span className={s.left}>{effect.left ?? "do zakończenia"}</span>
        </EffectMark>
      ))}
      {counters.map((counter) => (
        <EffectMark key={counter.key} tone="magic">
          {counter.name}
          <span className={s.count}>
            {counter.value}
            {counter.max === undefined ? "" : `/${counter.max}`}
          </span>
        </EffectMark>
      ))}
    </>
  );
}
