/**
 * Why: the player's own part of the fight in battle mode: their statuses, spelled out, and the things the GM has
 * shown (children). Whose turn it is, the order of play, the round, the turn time and "Zakończ turę" are in the
 * TurnDock, on every page, so they are not repeated here. Between fights the same block takes the player's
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
import { type ReactNode, useState } from "react";
import { sendCampaignAction } from "../campaignStore";
import { OwnHandouts } from "../notes/components/OwnHandouts";
import { turnStateOf, useOwnCampaign } from "../ownCampaign";
import s from "./FightPanel.module.css";
import { NumberField } from "./InlineField";
import { EndedStatuses, StatusMark } from "./StatusMark";

export function FightPanelView({
  view,
  me,
  onSend,
  children,
}: {
  view: CampaignView;
  /** The player's own character. */
  me: Participant;
  onSend: (action: CampaignAction) => Promise<boolean>;
  /** Under the statuses. */
  children?: ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  const inFight = turnStateOf(view, me.id) !== null;
  const hasStatuses = me.statuses.length > 0 || me.ended.length > 0;

  const send = async (action: CampaignAction) =>
    setFailed(!(await onSend(action)));

  return (
    <section
      className={s.panel}
      aria-label={inFight ? "Twoje statusy" : "Przy stole"}
    >
      <header className={s.head}>
        <Text as="span" size="sm" weight="semibold" color="muted">
          {inFight ? "Twoje statusy" : "Przed walką"}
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

      {hasStatuses ? (
        <div className={s.mine}>
          {me.statuses.map((status) => (
            <StatusMark key={status.id} status={status} />
          ))}
          <EndedStatuses names={me.ended} />
        </div>
      ) : inFight ? (
        <Text size="sm" color="muted">
          Brak statusów.
        </Text>
      ) : null}
      {children}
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
    >
      <OwnHandouts view={view} />
    </FightPanelView>
  );
}
