/**
 * Why: the campaign the open character plays in, so the sheet can show the fight without visiting `/campaigns`.
 * `useOwnCampaign` gives the live campaign and the character's place in it; `turnStateOf` says in one value whose
 * turn it is, for every button that mentions it. `OwnCampaignSync` is the single place with the side effects.
 * `OwnCampaignSync` also announces the renewal moment when a live save changes the sheet's resources.
 * Use in: the shell, the sheet sidebar and battle mode. `OwnCampaignSync` is mounted once, in AppTopBar.
 * Keep out: GM controls (CampaignPage) and the live connection itself (campaignStore).
 */
import { useCharacterOwnerStore } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import { useCloudCharacterListStore } from "@/store/cloudCharacterRepository";
import { openCloudCharacter } from "@/store/openCloudCharacter";
import {
  isCloudLoadInProgress,
  setLiveCharacterSync,
  subscribeCloudLoad,
} from "@/store/persistence/characterSync";
import { useAuthStore } from "@/store/useAuthStore";
import {
  type CampaignState,
  type CampaignView,
  type Participant,
  campaignOfSlug,
  characterParticipantId,
  opensFight,
  turnLines,
  turnsUntil,
} from "@wrpg/campaign";
import { useEffect, useRef, useSyncExternalStore } from "react";
import {
  type LiveCampaign,
  refreshCampaignList,
  useCampaign,
  useCampaignList,
} from "./campaignStore";
import { useOfferSync } from "./companionOffers";
import { participantName } from "./participantName";
import { resourceSnapshotOf } from "./renewal/localTime";
import { sheetRenewalOf } from "./renewal/ownRenewal";
import {
  type NotedReason,
  renewalOf,
  renewalReasonsOf,
  takeReasons,
} from "./renewal/renewal";
import { announceRenewal } from "./renewal/renewalStore";
import { clearSoloTurns } from "./renewal/soloStore";

export interface OwnCampaign {
  view: CampaignView;
  campaign: LiveCampaign;
  me: Participant;
}

/** The open character's campaign and its participant id, or nulls when it plays in none (or is someone else's). */
export const useOwnPlace = () => {
  const userId = useAuthStore((state) => state.user?.id);
  const isForeign = useCharacterOwnerStore((state) => state.owner !== null);
  const isCreated = useCharacterStore(({ character }) => character.isCreated);
  const cloudSlug = useCharacterOwnerStore((state) => state.slug);
  const slug = isCreated ? cloudSlug : null;
  const { list } = useCampaignList();
  const summary = userId && !isForeign ? campaignOfSlug(list, slug) : undefined;
  return summary && userId && slug !== null
    ? {
        summary,
        campaignId: summary.id,
        participantId: characterParticipantId(userId, slug),
      }
    : { summary: null, campaignId: null, participantId: null };
};

export const useOwnCampaign = (): OwnCampaign | null => {
  const { campaignId, participantId } = useOwnPlace();
  const campaign = useCampaign(campaignId);
  const view = campaign?.view;
  const me = view?.state.participants.find((p) => p.id === participantId);
  return campaign && view && me ? { view, campaign, me } : null;
};

export interface TurnState {
  round: number;
  isMine: boolean;
  /** Whose turn it is. */
  activeName: string;
  /** Turns until the character plays: 0 = now, null = it sits this fight out. */
  wait: number | null;
}

/** Null between fights. */
export const turnStateOf = (
  view: CampaignView,
  participantId: string,
): TurnState | null => {
  const { combat, participants } = view.state;
  const active = participants.find((p) => p.id === combat?.activeId);
  if (!combat || !active) return null;
  const wait = turnsUntil(view.state, participantId);
  return {
    round: combat.round,
    isMine: wait === 0,
    activeName: participantName(view, active),
    wait,
  };
};

/** Loads the campaign list, makes edits of a character in a campaign reach the others within a second, and
 * brings the GM's edits of its resources into the open sheet. Renders nothing. */
export function OwnCampaignSync() {
  const userId = useAuthStore((state) => state.user?.id);
  // biome-ignore lint/correctness/useExhaustiveDependencies: another user means another list
  useEffect(() => {
    void refreshCampaignList();
  }, [userId]);

  const { campaignId, participantId } = useOwnPlace();
  useEffect(() => {
    if (campaignId) clearSoloTurns();
    setLiveCharacterSync(campaignId !== null);
    return () => setLiveCharacterSync(false);
  }, [campaignId]);

  const campaign = useCampaign(campaignId);
  const view = campaign?.view;
  const loadingCloud = useSyncExternalStore(
    subscribeCloudLoad,
    isCloudLoadInProgress,
  );
  useOfferSync(campaign, participantId, loadingCloud);
  // Why the resources changed: the campaign says it (a turn, time passing, a fight's end), sometimes one update
  // before the renewed save comes.
  const seen = useRef<{ id: string | null; state: CampaignState | null }>({
    id: null,
    state: null,
  });
  const reasons = useRef<NotedReason[]>([]);
  useEffect(() => {
    if (!view || !participantId) return;
    const previous =
      seen.current.id === participantId ? seen.current.state : null;
    seen.current = { id: participantId, state: view.state };
    const me = previous?.participants.find(({ id }) => id === participantId);
    const { facts } = sheetRenewalOf(useCharacterStore.getState().character);
    const now = Date.now();
    // Most characters get nothing at these two moments: then a hit from the GM right after is not "the turn's end".
    for (const reason of renewalReasonsOf(previous, view.state, participantId))
      if (
        (reason.kind !== "turnEnd" ||
          (me && turnLines("end", me, facts).length > 0)) &&
        (reason.kind !== "fightStart" || opensFight(facts))
      )
        reasons.current = [...reasons.current, { reason, at: now }];

    const edits = view.characters.find(
      (entry) => entry.isMine && entry.participantId === participantId,
    )?.resourceEdits;
    if (loadingCloud || !edits) return;
    const store = useCharacterStore.getState();
    const before = store.character;
    store.applyGmResourceEdits(edits);
    const after = useCharacterStore.getState().character;
    if (after === before) return;
    const fresh = takeReasons(reasons.current, now);
    reasons.current = [];
    const renewal = renewalOf(
      resourceSnapshotOf(before),
      resourceSnapshotOf(after),
      fresh.length ? fresh : [{ kind: "gm" }],
    );
    if (renewal) announceRenewal(renewal);
  }, [view, participantId, loadingCloud]);
  return null;
}

/**
 * A player who opens a campaign wants to play in it: makes their character of that campaign the open one, so the sheet
 * and the party belong together. Leaves an open character alone when it would be lost (not in the cloud) or is
 * another player's.
 */
export function useOpenMemberCharacter(view: CampaignView) {
  const userId = useAuthStore((state) => state.user?.id);
  const { list } = useCampaignList();
  const { campaignId } = useOwnPlace();
  const slug =
    view.role === "player" && campaignId !== view.id
      ? list?.find(({ id }) => id === view.id)?.mySlugs[0]
      : undefined;
  const cloudReady = useCloudCharacterListStore(
    (state) => state.lastFetchedUserId === userId,
  );
  useEffect(() => {
    if (!userId || !slug || !cloudReady) return;
    const { character } = useCharacterStore.getState();
    const { owner, slug: openSlug } = useCharacterOwnerStore.getState();
    const isSaved = useCloudCharacterListStore
      .getState()
      .characters.some((meta) => meta.slug === openSlug);
    if (owner) return;
    if (character.isCreated && !isSaved) return;
    void openCloudCharacter({ userId, slug });
  }, [userId, slug, cloudReady]);
}
