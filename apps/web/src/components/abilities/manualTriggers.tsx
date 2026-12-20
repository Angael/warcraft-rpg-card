/**
 * Why: buttons for events the app can't see (`on: "manual"` triggers: "Udana Parada", "Śmierć sojusznika",
 * "Zdana Koncentracja"). Pressing one fires the trigger through the shared rules (`fireManual`: gains, a primed
 * effect, perTurn, undo) and shows a toast; a dice gain shows "1d4+1 → 4" with the number editable, so the player
 * can type what the dice really showed (`correctRoll`). A gain with alternative pools the character both tracks
 * ("Energii / Gniewu") asks which one in a menu.
 * Use in: AbilityCard (the entry's own triggers) and FightPanel › Twoje statusy (triggers that apply now: their
 * `when` holds, or the entry's effect is on, or the entry has no ability card). `RolledLines` also shows the rolls
 * of a use in its toast (useAbilityUse).
 * Keep out: the rules (packages/campaign combat), which triggers exist (handbook `combat` data).
 */
import { combatContext } from "@/domain/combat/combatContext";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import { Button, Menu, MenuItem, NumberInput, Tooltip, showToast } from "@/ui";
import {
  type CombatContext,
  type CombatState,
  type RolledGain,
  conditionEnv,
  correctRoll,
  fireManual,
  gainChoices,
  manualTriggers,
  undoUse,
} from "@wrpg/campaign";
import { HANDBOOK_COMBAT, type Trigger, conditionsHold } from "@wrpg/handbook";
import { ArrowRight, Zap } from "lucide-react";
import { useState } from "react";
import s from "./manualTriggers.module.css";

/** One manual trigger as a button. */
export interface ManualTriggerView {
  key: string;
  entryId: string;
  label: string;
  /** Pools the player picks from for the first gain with alternatives (empty: no choice). */
  choices: { index: number; label: string }[];
  /** Which gain the choices are for. */
  gainIndex: number;
}

const conditions = (trigger: Trigger) =>
  (trigger.when ?? []).flatMap((condition) =>
    condition.kind === "spentThisTurn" ? [] : [condition],
  );

/**
 * The manual triggers to show. `card`: the triggers of `entryIds` (an effect's only while it is on).
 * `statuses`: those that apply now — the entry's effect is on, the trigger's `when` holds, or the
 * entry is not an ability (a talent or path option has no card on the battle tab).
 */
export function manualTriggerViews(
  entryIds: readonly string[],
  battle: CombatState,
  ctx: CombatContext,
  where: "card" | "statuses",
): ManualTriggerView[] {
  const env = conditionEnv(battle, ctx);
  const active = new Set(battle.active.map(({ entryId }) => entryId));
  return [...new Set(entryIds)].flatMap((entryId) =>
    manualTriggers(ctx.defs(entryId), entryId).flatMap(
      ({ key, trigger, fromEffect }) => {
        const holds = conditionsHold(conditions(trigger), env, entryId);
        if (holds === false) return [];
        if (fromEffect && !active.has(entryId)) return [];
        if (
          where === "statuses" &&
          !active.has(entryId) &&
          !(trigger.when?.length && holds === true) &&
          entryId.startsWith("ability:")
        )
          return [];
        const gainIndex = (trigger.gain ?? []).findIndex(
          (gain) => gainChoices(ctx, gain).length > 1,
        );
        return [
          {
            key,
            entryId,
            label: trigger.label ?? "Zdarzenie",
            choices:
              gainIndex === -1
                ? []
                : gainChoices(ctx, (trigger.gain ?? [])[gainIndex]),
            gainIndex,
          },
        ];
      },
    ),
  );
}

const contextFor = (character: Character, inFight: boolean) =>
  combatContext(character, deriveCharacter(character), { inFight });

/** A rolled dice gain with its number editable: "1d4+1 (arrow icon) [4] +4 Energia". */
export function RollFix({
  roll,
  inFight,
}: {
  roll: RolledGain;
  inFight: boolean;
}) {
  const [current, setCurrent] = useState(roll);
  return (
    <span className={s.roll}>
      {roll.dice}
      <ArrowRight size={12} aria-hidden className={s.arrow} />
      <NumberInput
        variant="inline"
        aria-label={`Wynik rzutu ${roll.dice}`}
        value={current.rolled}
        onChange={(value) => {
          const { character, applyCombatResult } = useCharacterStore.getState();
          const result = correctRoll(
            character.battle,
            contextFor(character, inFight),
            current,
            value,
          );
          applyCombatResult(result);
          setCurrent(result.roll);
        }}
      />{" "}
      <Tooltip label="Wpisz, co wypadło na kościach, jeśli rzucałeś sam">
        <span className={s.rollResult}>
          {current.applied >= 0 ? "+" : "−"}
          {Math.abs(current.applied)} {current.label}
        </span>
      </Tooltip>
    </span>
  );
}

/** Toast lines: the notes, with each rolled gain's note replaced by its editable roll. */
export function RolledLines({
  lines,
  rolls,
  inFight,
}: {
  lines: readonly string[];
  rolls: readonly RolledGain[];
  inFight: boolean;
}) {
  const rest = lines.filter(
    (line) => !rolls.some((roll) => line.startsWith(`${roll.dice}: wypadło `)),
  );
  return (
    <>
      {rest.map((line, index) => (
        <span key={`${index}:${line}`} className={s.line}>
          {line}
        </span>
      ))}
      {rolls.map((roll) => (
        <RollFix
          key={`${roll.trigger}:${roll.gainIndex}`}
          roll={roll}
          inFight={inFight}
        />
      ))}
    </>
  );
}

/** Fires a manual trigger for the open character and shows what it did. */
export function fireManualTrigger(
  view: ManualTriggerView,
  inFight: boolean,
  pick?: number,
) {
  const { character, applyCombatResult } = useCharacterStore.getState();
  const id =
    globalThis.crypto?.randomUUID?.() ??
    `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const result = fireManual(character.battle, contextFor(character, inFight), {
    id,
    key: view.key,
    ...(pick === undefined || view.gainIndex === -1
      ? {}
      : { choices: { picks: { [view.gainIndex]: pick } } }),
  });
  applyCombatResult(result);
  const fired = result.state.turn.some((record) => record.id === id);
  const undo = () => {
    const { character, applyCombatResult } = useCharacterStore.getState();
    if (!character.battle.turn.some((record) => record.id === id)) return;
    applyCombatResult(
      undoUse(character.battle, contextFor(character, inFight), id),
    );
  };
  showToast({
    id,
    title: `„${view.label}”`,
    tone: fired ? "neutral" : "warning",
    message: (
      <RolledLines
        lines={
          fired || result.notes.length
            ? result.notes
            : ["Nic się nie zmieniło: warunek nie zachodzi albo limit na turę."]
        }
        rolls={result.rolls}
        inFight={inFight}
      />
    ),
    actions: fired ? [{ label: "Cofnij", onClick: undo }] : [],
  });
}

/** One trigger's button; with pool alternatives a menu asks which pool. */
export function ManualTriggerButton({
  view,
  onFire,
}: {
  view: ManualTriggerView;
  onFire: (view: ManualTriggerView, pick?: number) => void;
}) {
  const [opened, setOpened] = useState(false);
  const button = (
    <Button
      size="compact-xs"
      variant="default"
      leftSection={<Zap size={12} aria-hidden />}
      onClick={view.choices.length ? undefined : () => onFire(view)}
    >
      {view.label}
    </Button>
  );
  if (!view.choices.length) return button;
  return (
    <Menu opened={opened} onChange={setOpened} trigger={button} width={180}>
      {view.choices.map((choice) => (
        <MenuItem
          key={choice.index}
          onSelect={() => onFire(view, choice.index)}
        >
          {choice.label}
        </MenuItem>
      ))}
    </Menu>
  );
}

/** The row of manual trigger buttons; nothing when there are none. */
export function ManualTriggerButtons({
  views,
  onFire,
  className,
}: {
  views: readonly ManualTriggerView[];
  onFire: (view: ManualTriggerView, pick?: number) => void;
  className?: string;
}) {
  if (!views.length) return null;
  return (
    <span className={className ?? s.row}>
      {views.map((view) => (
        <ManualTriggerButton key={view.key} view={view} onFire={onFire} />
      ))}
    </span>
  );
}

/** The triggers of the open character's entries, as `manualTriggerViews` picks them. */
export function useManualTriggers(
  entryIds: readonly string[],
  where: "card" | "statuses",
  inFight: boolean,
): ManualTriggerView[] {
  const character = useCharacterStore((state) => state.character);
  const ids = entryIds.filter((id) => HANDBOOK_COMBAT[id]);
  if (!ids.some((id) => manualTriggers(HANDBOOK_COMBAT[id], id).length))
    return [];
  return manualTriggerViews(
    ids,
    character.battle,
    contextFor(character, inFight),
    where,
  );
}
