/**
 * Why: the open character's renewal together with what its campaign remembers about it (answers, turns owed, what this
 * turn has already given). Standalone turns are available only when the sheet has no campaign.
 * Use in: the sidebar's resources and RenewalQuestion. Keep out: drawing.
 */
import { sendCampaignAction, useCampaignList } from "@/campaign/campaignStore";
import { useOwnCampaign, useOwnPlace } from "@/campaign/ownCampaign";
import { useCharacterOwnerStore } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import { useAuthStore } from "@/store/useAuthStore";
import {
  type CampaignAction,
  type CampaignState,
  type Participant,
  type PoolField,
  openQuestions,
} from "@wrpg/campaign";
import { type SheetRenewal, sheetRenewalOf } from "./ownRenewal";
import { useSoloTurns } from "./soloStore";
import { sendSolo, soloTable } from "./soloTurns";

export interface OwnRenewal {
  solo?: boolean;
  sheet: SheetRenewal;
  participant: Participant | null;
  state: CampaignState | null;
  onSend: (action: CampaignAction) => Promise<boolean>;
}

export const useOwnRenewal = (): OwnRenewal => {
  const sheet = sheetRenewalOf(useCharacterStore((state) => state.character));
  const own = useOwnCampaign();
  const { campaignId } = useOwnPlace();
  const { list } = useCampaignList();
  const { owner, slug } = useCharacterOwnerStore();
  const user = useAuthStore((s) => s.user);
  const loading = useAuthStore((s) => s.isAuthLoading);
  const local = useSoloTurns();
  // Do not offer solo turns on another player's sheet or while sign-in and
  // campaign membership are still loading for the open character.
  const canPlaySolo =
    !own && !campaignId && !loading && !owner && (!user || (slug && list));
  if (canPlaySolo) {
    const state = local ?? soloTable;
    return {
      sheet,
      solo: true,
      state,
      participant: local?.participants[0] ?? null,
      onSend: async (action) => sendSolo(state, action),
    };
  }
  return {
    sheet,
    participant: own?.me ?? null,
    state: own?.view.state ?? null,
    onSend: async (action) =>
      own ? sendCampaignAction(own.view.id, action) : false,
  };
};

/** The question to stop the player for, only around a fight their character is in. */
export const questionNow = ({
  sheet,
  participant,
  state,
}: Pick<OwnRenewal, "sheet" | "participant" | "state">) =>
  participant?.inCombat && (state?.combat || state?.rolling)
    ? openQuestions(participant, sheet.facts)[0]
    : undefined;

/** How much the app added to the pool at the start of the turn the character is playing now. */
export const addedThisTurn = (
  state: CampaignState | null,
  participant: Participant | null,
  field: PoolField,
): number =>
  state?.combat && participant && state.combat.activeId === participant.id
    ? (participant.renewal?.gained?.[field] ?? 0)
    : 0;
