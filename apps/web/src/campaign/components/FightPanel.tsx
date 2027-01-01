/**
 * Why: the player's own part of the fight in battle mode: their statuses, spelled out. What the GM has shown is on
 * the Kampania page (CampaignPage), not here. Whose turn it is, the order of play, the round, the turn time and "Zakończ turę" are in the
 * TurnDock, on every page, so they are not repeated here. Without statuses there is nothing to say, so there is no
 * block at all; one that has just run out stays until the end of the player's next turn. When a fight is about to start the same
 * block takes the player's initiative.
 * Use in: BattleTab (`FightPanel`, wired to the open character's campaign); `FightPanelView` is the store-free view.
 * Keep out: what the TurnDock shows, GM controls (CampaignPage) and the player's own resources (sidebar).
 */
import { useCharacterStore } from "@/store/characterStore";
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
import { useOwnCampaign } from "../ownCampaign";
import { SoloPanel } from "../renewal/SoloPanel";
import s from "./FightPanel.module.css";
import { NumberField } from "./InlineField";
import { EndedStatuses, StanceMark, StatusMark } from "./StatusMark";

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
  const character = useCharacterStore((state) => state.character);
  const hasStatuses =
    !!character.activeStanceId || me.statuses.length > 0 || me.ended.length > 0;

  const { rolling } = view.state;
  if (!rolling && !hasStatuses) return null;

  const send = async (action: CampaignAction) =>
    setFailed(!(await onSend(action)));

  return (
    <section
      className={s.panel}
      aria-label={rolling ? "Zaraz walka" : "Twoje statusy"}
    >
      <header className={s.head}>
        <Text as="span" size="sm" weight="semibold" color="muted">
          {rolling ? "Zaraz walka" : "Twoje statusy"}
        </Text>
        {failed ? (
          <span className={s.failed} role="alert">
            Nie udało się. Spróbuj ponownie.
          </span>
        ) : null}
        {rolling ? (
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
        ) : null}
      </header>

      {hasStatuses ? (
        <div className={s.mine}>
          <StanceMark character={character} />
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
  if (!own) return <SoloPanel />;
  const { view, me } = own;
  return (
    <FightPanelView
      view={view}
      me={me}
      onSend={(action) => sendCampaignAction(view.id, action)}
    />
  );
}
