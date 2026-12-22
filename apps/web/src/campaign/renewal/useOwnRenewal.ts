/**
 * Why: the open character's renewal together with what its campaign remembers about it (effects, answers, a number
 * typed by hand), for every place on the sheet that shows or changes it. Without a campaign there is nothing to
 * remember, so `participant` is null and the sheet only explains the rules.
 * Use in: the sidebar's resources, FightPanel and RenewalQuestion. Keep out: drawing.
 */
import { sendCampaignAction } from "@/campaign/campaignStore";
import { useOwnCampaign } from "@/campaign/ownCampaign";
import { useCharacterStore } from "@/store/characterStore";
import {
  type CampaignAction,
  type CampaignState,
  type Participant,
  type PoolField,
  openQuestions,
} from "@wrpg/campaign";
import { type SheetRenewal, sheetRenewalOf } from "./ownRenewal";

export interface OwnRenewal {
  sheet: SheetRenewal;
  participant: Participant | null;
  state: CampaignState | null;
  onSend: (action: CampaignAction) => Promise<boolean>;
}

export const useOwnRenewal = (): OwnRenewal => {
  const sheet = sheetRenewalOf(useCharacterStore((state) => state.character));
  const own = useOwnCampaign();
  return {
    sheet,
    participant: own?.me ?? null,
    state: own?.view.state ?? null,
    onSend: async (action) =>
      own ? sendCampaignAction(own.view.id, action) : false,
  };
};

export const isFighting = (
  state: CampaignState | null,
  participant: Participant | null,
) => !!state?.combat && !!participant?.inCombat;

/** A question worth stopping the player for: a fight is on or about to start, and a rule of theirs waits for it. */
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
