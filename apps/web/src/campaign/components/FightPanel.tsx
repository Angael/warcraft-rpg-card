/**
 * Why: the player's own part of the fight in battle mode: their statuses, spelled out. What the GM has shown is on
 * the Kampania page (CampaignPage), not here. Whose turn it is, the order of play, the round and "Zakończ turę" are in the
 * TurnDock, on every page, so they are not repeated here. Without statuses a fight leaves only the turn renewal setting,
 * with no heading; a status that has just run out stays until the end of the player's next turn. Between fights the same block takes the player's
 * initiative for the next one.
 * The character's own effects (states, buffs it switched on) and counters ("Napięcie 2/3") are listed with the
 * statuses; they work without a campaign, so the block also shows outside a fight when something is on. Without a
 * campaign fight a small "Koniec tury" ends the player's own turn locally (`turnEnd`, then the next `turnStart`), so
 * effects with turns count down.
 * Use in: BattleTab (`FightPanel`, wired to the open character and its campaign); `FightPanelView` is the store-free view.
 * Keep out: what the TurnDock shows, GM controls (CampaignPage) and the player's own resources (sidebar).
 */
import {
  ManualTriggerButtons,
  type ManualTriggerView,
  fireManualTrigger,
  useManualTriggers,
} from "@/components/abilities/manualTriggers";
import { combatContext } from "@/domain/combat/combatContext";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { Button, IconButton, Text } from "@/ui";
import {
  type CampaignAction,
  type CampaignView,
  MAX_INITIATIVE,
  MIN_INITIATIVE,
  type Participant,
  leaveEffect,
  turnEnd,
  turnStart,
} from "@wrpg/campaign";
import { X } from "lucide-react";
import { useState } from "react";
import { sendCampaignAction } from "../campaignStore";
import { type OwnCounter, type OwnEffect, ownCombat } from "../combatEffects";
import { turnStateOf, useOwnCampaign } from "../ownCampaign";
import s from "./FightPanel.module.css";
import { NumberField } from "./InlineField";
import { EffectMark, EndedStatuses, StatusMark } from "./StatusMark";

function OwnCombat({
  effects,
  counters,
  onLeave,
}: {
  effects: readonly OwnEffect[];
  counters: readonly OwnCounter[];
  onLeave: (entryId: string) => void;
}) {
  return (
    <>
      {effects.map((effect) => (
        <span key={effect.entryId} className={s.effect}>
          <EffectMark tone="accent">
            {effect.name}
            <span className={s.left}>{effect.left ?? "do zakończenia"}</span>
          </EffectMark>
          {effect.canLeave ? (
            <IconButton
              size="xs"
              variant="subtle"
              tooltip={`Zakończ: ${effect.name}`}
              onClick={() => onLeave(effect.entryId)}
            >
              <X size={13} />
            </IconButton>
          ) : null}
        </span>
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

export function FightPanelView({
  view,
  me,
  onSend,
  effects = [],
  counters = [],
  onLeave = () => {},
  onEndTurn,
  triggers = [],
  onFire = () => {},
}: {
  /** null: the character is in no campaign; only its own effects show. */
  view: CampaignView | null;
  /** The player's own character. */
  me: Participant | null;
  onSend: (action: CampaignAction) => Promise<boolean>;
  effects?: readonly OwnEffect[];
  counters?: readonly OwnCounter[];
  onLeave?: (entryId: string) => void;
  /** Ends the player's own turn without a campaign fight (shown only then, while an effect counts turns). */
  onEndTurn?: () => void;
  /** Buttons for events the app can't see that apply now ("Udana Parada"). */
  triggers?: readonly ManualTriggerView[];
  onFire?: (view: ManualTriggerView, pick?: number) => void;
}) {
  const [failed, setFailed] = useState(false);
  const inFight = Boolean(view && me && turnStateOf(view, me.id) !== null);
  const own = effects.length > 0 || counters.length > 0 || triggers.length > 0;
  const hasStatuses =
    own || (me ? me.statuses.length > 0 || me.ended.length > 0 : false);
  if (!me && !own) return null;
  const titled = inFight || !me;

  const send = async (action: CampaignAction) =>
    setFailed(!(await onSend(action)));

  return (
    <section
      className={s.panel}
      aria-label={
        !titled
          ? "Przy stole"
          : hasStatuses
            ? "Twoje statusy"
            : "Regeneracja w walce"
      }
    >
      {!titled || hasStatuses || failed ? (
        <header className={s.head}>
          <Text as="span" size="sm" weight="semibold" color="muted">
            {!titled ? "Przed walką" : hasStatuses ? "Twoje statusy" : null}
          </Text>
          {onEndTurn && !inFight && effects.some((effect) => effect.turns) ? (
            <Button size="compact-xs" variant="default" onClick={onEndTurn}>
              Koniec tury
            </Button>
          ) : null}
          {failed ? (
            <span className={s.failed} role="alert">
              Nie udało się. Spróbuj ponownie.
            </span>
          ) : null}
          {inFight || !me ? null : (
            <span className={s.initiative}>
              Inicjatywa{" "}
              <NumberField
                aria-label="Twoja inicjatywa"
                value={me.initiative}
                min={MIN_INITIATIVE}
                max={MAX_INITIATIVE}
                onCommit={(initiative) =>
                  void send({
                    type: "setInitiative",
                    participantId: me.id,
                    initiative,
                  })
                }
              />
            </span>
          )}
        </header>
      ) : null}
      {me ? (
        <div className={s.renewal}>
          <label>
            Energia / Gniew na początku tury{" "}
            <NumberField
              aria-label="Regeneracja na turę"
              min={0}
              max={99}
              value={me.turnRenewal ?? 1}
              onCommit={(value) =>
                void send({
                  type: "setTurnRenewal",
                  participantId: me.id,
                  amount: value ?? 1,
                })
              }
            />
          </label>
          <span>
            {me.turnRenewal === 0
              ? "Wstrzymana"
              : me.turnRenewal
                ? "Zmieniona"
                : "0 wstrzymuje regenerację"}{" "}
            · po walce wraca +1
          </span>
        </div>
      ) : null}

      {hasStatuses ? (
        <div className={s.mine}>
          {me?.statuses.map((status) => (
            <StatusMark key={status.id} status={status} />
          ))}
          <OwnCombat effects={effects} counters={counters} onLeave={onLeave} />
          {me ? <EndedStatuses names={me.ended} /> : null}
          <ManualTriggerButtons views={triggers} onFire={onFire} />
        </div>
      ) : null}
    </section>
  );
}

export function FightPanel() {
  const own = useOwnCampaign();
  const battle = useCharacterStore((state) => state.character.battle);
  const { effects, counters } = ownCombat(battle);
  const leave = (entryId: string) => {
    const { character, applyCombatResult } = useCharacterStore.getState();
    const context = combatContext(character, deriveCharacter(character), {
      inFight: Boolean(own && turnStateOf(own.view, own.me.id)),
    });
    applyCombatResult(leaveEffect(character.battle, context, entryId));
  };
  const endTurn = () => {
    const { character, applyCombatResult } = useCharacterStore.getState();
    const context = combatContext(character, deriveCharacter(character), {
      inFight: false,
    });
    const ended = turnEnd(character.battle, context);
    const next = turnStart(ended.state, { ...context, values: ended.values });
    applyCombatResult({
      ...next,
      ended: [...ended.ended, ...next.ended],
      notes: [...ended.notes, ...next.notes],
    });
  };
  const inFight = Boolean(own && turnStateOf(own.view, own.me.id));
  const derived = useDerivedCharacter();
  const triggers = useManualTriggers(
    [
      ...derived.ownedCombatEntryIds,
      ...battle.active.map(({ entryId }) => entryId),
    ],
    "statuses",
    inFight,
  );
  return (
    <FightPanelView
      view={own?.view ?? null}
      me={own?.me ?? null}
      onSend={(action) =>
        own ? sendCampaignAction(own.view.id, action) : Promise.resolve(false)
      }
      effects={effects}
      counters={counters}
      onLeave={leave}
      {...(inFight ? {} : { onEndTurn: endTurn })}
      triggers={triggers}
      onFire={(view, pick) => fireManualTrigger(view, inFight, pick)}
    />
  );
}
