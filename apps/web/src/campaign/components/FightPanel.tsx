/**
 * Why: the player's own part of the fight in battle mode: their statuses, spelled out. What the GM has shown is on
 * the Kampania page (CampaignPage), not here. Whose turn it is, the order of play, the round and "Zakończ turę" are in the
 * TurnDock, on every page, so they are not repeated here. Without statuses a fight leaves only the turn renewal setting,
 * with no heading; a status that has just run out stays until the end of the player's next turn. Between fights the same block takes the player's
 * initiative for the next one.
 * Use in: BattleTab (`FightPanel`, wired to the open character's campaign); `FightPanelView` is the store-free view.
 * Keep out: what the TurnDock shows, GM controls (CampaignPage) and the player's own resources (sidebar).
 */
import { Text } from "@/ui";
import {
  type CampaignAction,
  type CampaignView,
  MAX_INITIATIVE,
  MIN_INITIATIVE,
  type Participant,
} from "@wrpg/campaign";
import { useState } from "react";
import { sendCampaignAction } from "../campaignStore";
import { turnStateOf, useOwnCampaign } from "../ownCampaign";
import s from "./FightPanel.module.css";
import { NumberField } from "./InlineField";
import { EndedStatuses, StatusMark } from "./StatusMark";

export function FightPanelView({
  view,
  me,
  onSend,
}: {
  view: CampaignView;
  /** The player's own character. */
  me: Participant;
  onSend: (action: CampaignAction) => Promise<boolean>;
}) {
  const [failed, setFailed] = useState(false);
  const inFight = turnStateOf(view, me.id) !== null;
  const hasStatuses = me.statuses.length > 0 || me.ended.length > 0;

  const send = async (action: CampaignAction) =>
    setFailed(!(await onSend(action)));

  return (
    <section
      className={s.panel}
      aria-label={
        !inFight
          ? "Przy stole"
          : hasStatuses
            ? "Twoje statusy"
            : "Regeneracja w walce"
      }
    >
      {!inFight || hasStatuses || failed ? (
        <header className={s.head}>
          <Text as="span" size="sm" weight="semibold" color="muted">
            {!inFight ? "Przed walką" : hasStatuses ? "Twoje statusy" : null}
          </Text>
          {failed ? (
            <span className={s.failed} role="alert">
              Nie udało się. Spróbuj ponownie.
            </span>
          ) : null}
          {inFight ? null : (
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

      {hasStatuses ? (
        <div className={s.mine}>
          {me.statuses.map((status) => (
            <StatusMark key={status.id} status={status} />
          ))}
          <EndedStatuses names={me.ended} />
        </div>
      ) : null}
    </section>
  );
}

export function FightPanel() {
  const own = useOwnCampaign();
  if (!own) return null;
  const { view, me } = own;
  return (
    <FightPanelView
      view={view}
      me={me}
      onSend={(action) => sendCampaignAction(view.id, action)}
    />
  );
}
