/**
 * Why: the player's own part of the fight in battle mode: their statuses, spelled out. What the GM has shown is on
 * the Kampania page (CampaignPage), not here. Whose turn it is, the order of play, the round, the turn time and "Zakończ turę" are in the
 * TurnDock, on every page, so they are not repeated here. Between fights the same block takes the player's
 * initiative for the next one.
 * The character's own effects (states, buffs it switched on) and counters ("Napięcie 2/3") are listed with the
 * statuses; they work without a campaign, so the block also shows outside a fight when something is on.
 * Use in: BattleTab (`FightPanel`, wired to the open character and its campaign); `FightPanelView` is the store-free view.
 * Keep out: what the TurnDock shows, GM controls (CampaignPage) and the player's own resources (sidebar).
 */
import { effectLeftText } from "@/components/abilities/abilityUse";
import { combatContext } from "@/domain/combat/combatContext";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { handbookNameOf } from "@/domain/engine/handbookUnlocks";
import { useCharacterStore } from "@/store/characterStore";
import { IconButton, Text } from "@/ui";
import {
  type CampaignAction,
  type CampaignView,
  type CombatState,
  MAX_INITIATIVE,
  MIN_INITIATIVE,
  type Participant,
  leaveEffect,
} from "@wrpg/campaign";
import { HANDBOOK_COMBAT } from "@wrpg/handbook";
import { X } from "lucide-react";
import { useState } from "react";
import { sendCampaignAction } from "../campaignStore";
import { turnStateOf, useOwnCampaign } from "../ownCampaign";
import s from "./FightPanel.module.css";
import { NumberField } from "./InlineField";
import { ConditionMark, EndedStatuses, StatusMark } from "./StatusMark";

/** An effect the character has on, as the panel lists it. */
export interface OwnEffect {
  entryId: string;
  name: string;
  /** "2 tury", "do końca walki"; undefined = until ended. */
  left?: string;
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
    name: handbookNameOf(effect.entryId) ?? effect.entryId,
    left: effectLeftText(effect),
    canLeave: !HANDBOOK_COMBAT[effect.entryId]?.effect?.noManualExit,
  })),
  counters: Object.entries(battle.counters).map(([key, value]) => {
    const cut = key.lastIndexOf("#");
    const def = HANDBOOK_COMBAT[key.slice(0, cut)]?.counters?.find(
      ({ id }) => id === key.slice(cut + 1),
    );
    return { key, name: def?.name ?? key.slice(cut + 1), value, max: def?.max };
  }),
});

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
          <ConditionMark tone="accent">
            {effect.name}
            <span className={s.left}>{effect.left ?? "do zakończenia"}</span>
          </ConditionMark>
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
        <ConditionMark key={counter.key} tone="magic">
          {counter.name}
          <span className={s.count}>
            {counter.value}
            {counter.max === undefined ? "" : `/${counter.max}`}
          </span>
        </ConditionMark>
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
}: {
  /** null: the character is in no campaign; only its own effects show. */
  view: CampaignView | null;
  /** The player's own character. */
  me: Participant | null;
  onSend: (action: CampaignAction) => Promise<boolean>;
  effects?: readonly OwnEffect[];
  counters?: readonly OwnCounter[];
  onLeave?: (entryId: string) => void;
}) {
  const [failed, setFailed] = useState(false);
  const inFight = Boolean(view && me && turnStateOf(view, me.id) !== null);
  const own = effects.length > 0 || counters.length > 0;
  const hasStatuses =
    own || (me ? me.statuses.length > 0 || me.ended.length > 0 : false);
  if (!me && !own) return null;
  const titled = inFight || !me;

  const send = async (action: CampaignAction) =>
    setFailed(!(await onSend(action)));

  return (
    <section
      className={s.panel}
      aria-label={titled ? "Twoje statusy" : "Przy stole"}
    >
      <header className={s.head}>
        <Text as="span" size="sm" weight="semibold" color="muted">
          {titled ? "Twoje statusy" : "Przed walką"}
        </Text>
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

      {hasStatuses ? (
        <div className={s.mine}>
          {me?.statuses.map((status) => (
            <StatusMark key={status.id} status={status} />
          ))}
          <OwnCombat effects={effects} counters={counters} onLeave={onLeave} />
          {me ? <EndedStatuses names={me.ended} /> : null}
        </div>
      ) : inFight ? (
        <Text size="sm" color="muted">
          Brak statusów.
        </Text>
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
    />
  );
}
