/**
 * Why: a player hands a mount or a summoned creature to another character of the campaign. The offer waits in the
 * campaign's state and the companion stays with its giver until it is taken: then the taker's app copies it from the
 * giver's save and the giver's app removes its own (`useOfferSync`), so an offer nobody takes loses nothing.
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
import { useEffect } from "react";
import {
  type LiveCampaign,
  liveCampaignView,
  sendCampaignAction,
} from "./campaignStore";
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
    take: async ({ offer: { fromId, companionId }, companion }) => {
      const sent = await send({
        type: "takeCompanion",
        participantId: me.id,
        fromId,
        companionId,
      });
      if (!sent) return;
      // The giver may have changed their mind a moment earlier: the API's answer decides.
      const taken = liveCampaignView(view.id)?.state.offers?.some(
        (entry) =>
          entry.taken &&
          entry.fromId === fromId &&
          entry.toId === me.id &&
          entry.companionId === companionId,
      );
      const { character, addCompanion } = useCharacterStore.getState();
      if (taken && !character.companions.some(({ id }) => id === companionId))
        addCompanion({ ...structuredClone(companion), active: true });
    },
    refuse: ({ offer: { fromId, companionId } }) =>
      void send({
        type: "dropOffer",
        participantId: me.id,
        fromId,
        companionId,
      }),
  };
}

const finishing = new Set<string>();
const announced = new Set<string>();
const keyOf = ({ fromId, toId, companionId }: CompanionOffer) =>
  `${fromId} ${toId} ${companionId}`;

/** Takes a companion that has a new owner off this sheet, then closes its offer once the save is in the cloud. */
const finishOffer = async (campaignId: string, offer: CompanionOffer) => {
  const key = keyOf(offer);
  if (finishing.has(key)) return;
  finishing.add(key);
  try {
    const { character, removeCompanion } = useCharacterStore.getState();
    if (character.companions.some(({ id }) => id === offer.companionId))
      removeCompanion(offer.companionId);
    if (await flushCloudSaves())
      await sendCampaignAction(campaignId, {
        type: "dropOffer",
        participantId: offer.fromId,
        fromId: offer.fromId,
        companionId: offer.companionId,
      });
  } finally {
    finishing.delete(key);
  }
};

/** The open character's side of every offer: finishes those that were taken, announces those that came. */
export function useOfferSync(
  campaign: LiveCampaign | null,
  participantId: string | null,
  loadingCloud: boolean,
) {
  useEffect(() => {
    const view = campaign?.view;
    if (!view || !participantId || loadingCloud || isCloudLoadInProgress())
      return;
    const offers = view.state.offers ?? [];
    const owned = useCharacterStore.getState().character.companions;
    for (const offer of offers)
      if (
        offer.fromId === participantId &&
        (offer.taken || !owned.some(({ id }) => id === offer.companionId))
      )
        void finishOffer(view.id, offer);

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
  }, [campaign, participantId, loadingCloud]);
}
