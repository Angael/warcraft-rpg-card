/**
 * Why: the campaign the open character plays in, so the sheet can show the fight without visiting `/campaigns`.
 * `useOwnCampaign` gives the live campaign and the character's place in it; `turnStateOf` says in one value whose
 * turn it is, for every button that mentions it. `OwnCampaignSync` is the single place with the side effects.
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
  type CampaignView,
  type Participant,
  characterParticipantId,
  turnsUntil,
} from "@wrpg/campaign";
import { useEffect, useSyncExternalStore } from "react";
import {
  type LiveCampaign,
  refreshCampaignList,
  useCampaign,
  useCampaignList,
} from "./campaignStore";
import { participantName } from "./participantName";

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
  const summary =
    userId && slug !== null && !isForeign
      ? list?.find((campaign) => campaign.mySlugs.includes(slug))
      : undefined;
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
    setLiveCharacterSync(campaignId !== null);
    return () => setLiveCharacterSync(false);
  }, [campaignId]);

  const view = useCampaign(campaignId)?.view;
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
