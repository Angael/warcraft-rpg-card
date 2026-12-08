/**
 * Why: the reminder on the player's own screen: the round, whose turn it is, how long until theirs, and
 * the statuses on their character with the turns left (and which have just ended). It is a row of the
 * sticky top bar, so it stays in sight on every sheet tab and in the handbook.
 * Use in: AppTopBar. Also the place that loads the campaign list and, while the open character is in a
 * campaign, makes its edits reach the others within a second.
 * Keep out: GM controls (CampaignPage).
 */
import { useCharacterOwnerStore } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import { nameToSlug } from "@/store/cloudCharacterRepository";
import {
  isCloudLoadInProgress,
  setLiveCharacterSync,
  subscribeCloudLoad,
} from "@/store/persistence/characterSync";
import { useAuthStore } from "@/store/useAuthStore";
import { Button } from "@/ui";
import {
  type CampaignAction,
  type CampaignView,
  characterParticipantId,
  turnsUntil,
} from "@wrpg/campaign";
import { Swords } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Link, useLocation } from "react-router";
import {
  refreshCampaignList,
  sendCampaignAction,
  useCampaign,
  useCampaignList,
} from "../campaignStore";
import { participantName } from "../participantName";
import { turnsLabel } from "../statuses";
import s from "./CombatStrip.module.css";
import { EndedStatuses, StatusMark } from "./StatusMark";

export function CombatStripView({
  view,
  participantId,
  onSend,
}: {
  view: CampaignView;
  /** The player's own character. */
  participantId: string;
  onSend: (action: CampaignAction) => Promise<unknown>;
}) {
  const [sending, setSending] = useState(false);
  const { combat, participants } = view.state;
  const me = participants.find((p) => p.id === participantId);
  if (!me || (!combat && !me.statuses.length)) return null;
  const active = participants.find((p) => p.id === combat?.activeId);
  const wait = turnsUntil(view.state, participantId);
  const myTurn = wait === 0;

  return (
    <section
      className={s.strip}
      data-my-turn={myTurn || undefined}
      aria-label="Walka"
    >
      {combat && active ? (
        <output className={s.turn}>
          <Swords size={17} aria-hidden />
          <span>Runda {combat.round}</span>
          <strong>
            {myTurn ? "Twoja tura!" : `Tura: ${participantName(view, active)}`}
          </strong>
          {wait ? (
            <span className={s.wait}>
              {wait === 1 ? "potem ty" : `twoja za ${turnsLabel(wait)}`}
            </span>
          ) : null}
        </output>
      ) : null}
      {me.statuses.map((status) => (
        <StatusMark key={status.id} status={status} />
      ))}
      <EndedStatuses names={me.ended} />
      <span className={s.actions}>
        {combat && myTurn ? (
          <Button
            size="compact-sm"
            loading={sending}
            onClick={async () => {
              setSending(true);
              await onSend({ type: "endTurn", ...combat });
              setSending(false);
            }}
          >
            Zakończ turę
          </Button>
        ) : null}
        <Button
          size="compact-sm"
          variant="subtle"
          component={Link}
          to={`/campaigns/${view.id}`}
        >
          Drużyna
        </Button>
      </span>
    </section>
  );
}

export function CombatStrip() {
  const userId = useAuthStore((state) => state.user?.id);
  const isForeign = useCharacterOwnerStore((state) => state.owner !== null);
  const slug = useCharacterStore(({ character }) =>
    character.isCreated ? nameToSlug(character.name || "unnamed") : null,
  );
  const { pathname } = useLocation();
  const { list } = useCampaignList();

  // biome-ignore lint/correctness/useExhaustiveDependencies: another user means another list
  useEffect(() => {
    void refreshCampaignList();
  }, [userId]);

  const campaignId =
    (userId &&
      slug !== null &&
      !isForeign &&
      list?.find((campaign) => campaign.mySlugs.includes(slug))?.id) ||
    null;
  useEffect(() => {
    setLiveCharacterSync(campaignId !== null);
    return () => setLiveCharacterSync(false);
  }, [campaignId]);

  const view = useCampaign(campaignId)?.view;
  const participantId =
    userId && slug !== null && !isForeign
      ? characterParticipantId(userId, slug)
      : null;
  const loadingCloud = useSyncExternalStore(
    subscribeCloudLoad,
    isCloudLoadInProgress,
  );
  useEffect(() => {
    const edits = view?.characters.find(
      (entry) => entry.isMine && entry.participantId === participantId,
    )?.resourceEdits;
    if (!loadingCloud && edits)
      useCharacterStore.getState().applyGmResourceEdits(edits);
  }, [view, participantId, loadingCloud]);

  // The campaign's own page shows all of this already.
  if (!view || !participantId || pathname === `/campaigns/${view.id}`)
    return null;
  return (
    <CombatStripView
      view={view}
      participantId={participantId}
      onSend={(action) => sendCampaignAction(view.id, action)}
    />
  );
}
