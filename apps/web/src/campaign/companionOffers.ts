/**
 * Why: a player hands a mount or a summoned creature to another character of the campaign. The offer waits in the
 * campaign's state and the companion stays with its giver until the other side has it: the taker's app copies it from
 * the giver's save and confirms it once its own save is in the cloud, and only then the giver's app removes its own
 * (`useOfferSync`). An offer nobody takes, or one interrupted halfway, loses nothing.
 * Use in: the companions tab (`useCompanionOffers`) and OwnCampaignSync (`useOfferSync`).
 * Keep out: the rules of an offer (packages/campaign, actions.ts).
 */
import { characterPicture } from "@/components/shared/handbookArt";
import { companionView } from "@/domain/companions/companionStats";
import { useCharacterStore } from "@/store/characterStore";
import {
  flushCloudSaves,
  isCloudLoadInProgress,
} from "@/store/persistence/characterSync";
import type { Companion } from "@/types/companions";
import { showToast } from "@/ui";
import type { CompanionOffer } from "@wrpg/campaign";
import { useEffect, useState } from "react";
import { type LiveCampaign, sendCampaignAction } from "./campaignStore";
import { useOwnCampaign } from "./ownCampaign";

export interface IncomingCompanion {
  offer: CompanionOffer;
  companion: Companion;
  /** With the number that tells it apart at its giver's. */
  name: string;
  fromName: string;
}

export interface CompanionRecipient {
  id: string;
  name: string;
  /** Their own picture or their race's; empty until their save is downloaded. */
  image: string;
}

export interface CompanionOffers {
  /** Characters a companion can be handed to. */
  recipients: CompanionRecipient[];
  incoming: IncomingCompanion[];
  /** Name of the character who has not taken this companion yet. */
  offeredTo: (companionId: string) => string | undefined;
  give: (companionId: string, toId: string) => void;
  cancel: (companionId: string) => void;
  take: (incoming: IncomingCompanion) => void;
  refuse: (incoming: IncomingCompanion) => void;
}

const nameOf = ({ view }: LiveCampaign, id: string) =>
  view?.characters.find(({ participantId }) => participantId === id)?.name ??
  "Postać";

/** Offers waiting for `meId`; one whose companion is gone or not downloaded yet is left out. */
const incomingOf = (
  campaign: LiveCampaign,
  meId: string,
): IncomingCompanion[] =>
  (campaign.view?.state.offers ?? []).flatMap((offer) => {
    if (offer.toId !== meId || offer.taken) return [];
    const owned = campaign.characters[offer.fromId]?.character.companions ?? [];
    const companion = owned.find(({ id }) => id === offer.companionId);
    return companion
      ? [
          {
            offer,
            companion,
            name: companionView(companion, owned).name,
            fromName: nameOf(campaign, offer.fromId),
          },
        ]
      : [];
  });

const failed = () =>
  showToast({
    tone: "danger",
    title: "Nie udało się",
    message: "Sprawdź połączenie i spróbuj ponownie.",
  });

/** Null outside a campaign. */
export function useCompanionOffers(): CompanionOffers | null {
  const own = useOwnCampaign();
  if (!own) return null;
  const { view, campaign, me } = own;
  const send = async (action: Parameters<typeof sendCampaignAction>[1]) => {
    const sent = await sendCampaignAction(view.id, action);
    if (!sent) failed();
    return sent;
  };
  return {
    recipients: view.characters
      .filter(({ participantId }) => participantId !== me.id)
      .map(({ participantId, name }) => ({
        id: participantId,
        name,
        image: characterPicture(campaign.characters[participantId]?.character),
      })),
    incoming: incomingOf(campaign, me.id),
    offeredTo: (companionId) => {
      const offer = view.state.offers?.find(
        (entry) => entry.fromId === me.id && entry.companionId === companionId,
      );
      return offer && nameOf(campaign, offer.toId);
    },
    give: async (companionId, toId) => {
      // The other side reads it from the save.
      if (!(await flushCloudSaves())) return failed();
      await send({
        type: "offerCompanion",
        participantId: me.id,
        companionId,
        toId,
      });
    },
    cancel: (companionId) =>
      void send({
        type: "dropOffer",
        participantId: me.id,
        fromId: me.id,
        companionId,
      }),
    // `useOfferSync` copies the companion once the API agrees: the giver may have changed their mind.
    take: ({ offer: { fromId, companionId } }) =>
      void send({
        type: "takeCompanion",
        participantId: me.id,
        fromId,
        companionId,
      }),
    refuse: ({ offer: { fromId, companionId } }) =>
      void send({
        type: "dropOffer",
        participantId: me.id,
        fromId,
        companionId,
      }),
  };
}

const RETRY_MS = 5_000;
const settling = new Set<string>();
const announced = new Set<string>();
const keyOf = ({ fromId, toId, companionId }: CompanionOffer) =>
  `${fromId} ${toId} ${companionId}`;

/** Tells the campaign about a change of this sheet, once the save with it is in the cloud. */
const settleOffer = async (
  campaignId: string,
  key: string,
  type: "receiveCompanion" | "dropOffer",
  participantId: string,
  { fromId, companionId }: CompanionOffer,
  retry: () => void,
) => {
  settling.add(key);
  const settled =
    (await flushCloudSaves()) &&
    (await sendCampaignAction(campaignId, {
      type,
      participantId,
      fromId,
      companionId,
    }));
  if (settled) settling.delete(key);
  else
    setTimeout(() => {
      settling.delete(key);
      retry();
    }, RETRY_MS);
};

/**
 * The open character's side of every offer: copies a companion it took, lets go of one that was received, announces
 * those that came. It works from the campaign's state alone, so a lost answer or a closed page only delays it.
 */
export function useOfferSync(
  campaign: LiveCampaign | null,
  participantId: string | null,
  loadingCloud: boolean,
) {
  const [attempt, setAttempt] = useState(0);
  // biome-ignore lint/correctness/useExhaustiveDependencies: `attempt` runs it again after a failure
  useEffect(() => {
    const view = campaign?.view;
    if (!view || !participantId || loadingCloud || isCloudLoadInProgress())
      return;
    const offers = view.state.offers ?? [];
    const { character, addCompanion, removeCompanion } =
      useCharacterStore.getState();
    for (const offer of offers) {
      const { fromId, toId, companionId, taken, received } = offer;
      const isMine = character.companions.some(({ id }) => id === companionId);
      const settle = (type: "receiveCompanion" | "dropOffer") => {
        const key = `${type} ${keyOf(offer)}`;
        if (!settling.has(key))
          void settleOffer(view.id, key, type, participantId, offer, () =>
            setAttempt((count) => count + 1),
          );
      };
      if (fromId === participantId && (received || !isMine)) {
        if (isMine) removeCompanion(companionId);
        settle("dropOffer");
      } else if (toId === participantId && taken && !received) {
        const companion = campaign.characters[
          fromId
        ]?.character.companions.find(({ id }) => id === companionId);
        // Not downloaded yet, or the giver has removed it.
        if (!isMine && !companion) continue;
        if (!isMine && companion)
          addCompanion({ ...structuredClone(companion), active: true });
        settle("receiveCompanion");
      }
    }

    const waiting = new Set(offers.map(keyOf));
    // Offered again after a refusal is news again.
    for (const key of announced) if (!waiting.has(key)) announced.delete(key);
    for (const { offer, name, fromName } of incomingOf(
      campaign,
      participantId,
    )) {
      const key = keyOf(offer);
      if (announced.has(key)) continue;
      announced.add(key);
      showToast({
        id: `offer ${key}`,
        tone: "info",
        title: `${fromName} przekazuje ci: ${name}`,
        message: "Czeka w zakładce Towarzysze.",
        autoClose: 10_000,
      });
    }
  }, [campaign, participantId, loadingCloud, attempt]);
}
