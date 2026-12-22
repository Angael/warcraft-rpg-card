/**
 * Why: the player's own part of the fight in battle mode: their statuses, spelled out. What the GM has shown is on
 * the Kampania page (CampaignPage), not here. Whose turn it is, the order of play, the round, the turn time and "Zakończ turę" are in the
 * TurnDock, on every page, so they are not repeated here. In a fight one row says what the character regains each turn
 * and opens the Regeneracja dialog. A status that has just run out stays until the end of the player's next turn. When
 * a fight is about to start the same block takes the player's initiative. Between fights there is nothing at all.
 * Use in: BattleTab (`FightPanel`, wired to the open character's campaign); `FightPanelView` is the store-free view.
 * Keep out: what the TurnDock shows, GM controls (CampaignPage) and the player's own resources (sidebar).
 */
import { RenewalDialog } from "@/campaign/renewal/RenewalDialog";
import {
  type SheetRenewal,
  renewalName,
  turnSummary,
} from "@/campaign/renewal/ownRenewal";
import { isFighting, useOwnRenewal } from "@/campaign/renewal/useOwnRenewal";
import { PlainButton, Text } from "@/ui";
import {
  type CampaignAction,
  type CampaignView,
  MAX_INITIATIVE,
  MIN_INITIATIVE,
  type Participant,
  openQuestions,
} from "@wrpg/campaign";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { sendCampaignAction } from "../campaignStore";
import { useOwnCampaign } from "../ownCampaign";
import s from "./FightPanel.module.css";
import { NumberField } from "./InlineField";
import { EndedStatuses, StatusMark } from "./StatusMark";

export function FightPanelView({
  view,
  me,
  renewal,
  onRenewal,
  onSend,
}: {
  view: CampaignView;
  /** The player's own character. */
  me: Participant;
  renewal: Pick<SheetRenewal, "facts" | "names">;
  /** Opens the Regeneracja dialog. */
  onRenewal: () => void;
  onSend: (action: CampaignAction) => Promise<boolean>;
}) {
  const [failed, setFailed] = useState(false);
  const hasStatuses = me.statuses.length > 0 || me.ended.length > 0;

  const { rolling } = view.state;
  const fighting = isFighting(view.state, me);
  if (!rolling && !hasStatuses && !fighting) return null;
  const hasHead = rolling || hasStatuses;

  const send = async (action: CampaignAction) =>
    setFailed(!(await onSend(action)));

  return (
    <section
      className={s.panel}
      aria-label={
        rolling ? "Zaraz walka" : hasStatuses ? "Twoje statusy" : "Twoja walka"
      }
    >
      {hasHead ? (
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
      ) : null}

      {hasStatuses ? (
        <div className={s.mine}>
          {me.statuses.map((status) => (
            <StatusMark key={status.id} status={status} />
          ))}
          <EndedStatuses names={me.ended} />
        </div>
      ) : null}
      {fighting ? (
        <RenewalRow me={me} renewal={renewal} onOpen={onRenewal} />
      ) : null}
    </section>
  );
}

/** What each turn gives, the effects that shape it, and an answer the app still waits for. */
function RenewalRow({
  me,
  renewal,
  onOpen,
}: {
  me: Participant;
  renewal: Pick<SheetRenewal, "facts" | "names">;
  onOpen: () => void;
}) {
  const asks = openQuestions(me, renewal.facts).length > 0;
  const effects = (me.renewal?.on ?? []).map(({ id, left }) =>
    left ? `${renewalName(id)}, jeszcze ${left}×` : renewalName(id),
  );
  return (
    <PlainButton
      className={s.renewal}
      aria-label="Regeneracja na turę"
      onClick={onOpen}
    >
      <span className={s.renewalName}>Regeneracja</span>
      <span className={s.renewalSum}>{turnSummary(renewal, me)}</span>
      {effects.length ? (
        <span className={s.renewalEffects}>{effects.join(" · ")}</span>
      ) : null}
      {asks ? <span className={s.asks}>Czeka na odpowiedź</span> : null}
      <ChevronRight size={16} className={s.chevron} aria-hidden />
    </PlainButton>
  );
}

export function FightPanel() {
  const own = useOwnCampaign();
  const { sheet } = useOwnRenewal();
  const [isOpen, setIsOpen] = useState(false);
  if (!own) return null;
  const { view, me } = own;
  return (
    <>
      <FightPanelView
        view={view}
        me={me}
        renewal={sheet}
        onRenewal={() => setIsOpen(true)}
        onSend={(action) => sendCampaignAction(view.id, action)}
      />
      {isOpen ? <RenewalDialog onClose={() => setIsOpen(false)} /> : null}
    </>
  );
}
