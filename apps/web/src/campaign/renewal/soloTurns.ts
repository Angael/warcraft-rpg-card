/** A one-player table uses the same actions, questions and turn order as the server.
 * Only resource changes are saved. The table belongs to the currently open sheet. */
import { withResourceValues } from "@/campaign/resourceValues";
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import {
  type CampaignAction,
  type CampaignState,
  EMPTY_CAMPAIGN_STATE,
  applyAction,
  countTurnRenewals,
  fightEndValues,
  syncCharacters,
} from "@wrpg/campaign";
import { resourceSnapshotOf } from "./localTime";
import { sheetRenewalOf } from "./ownRenewal";
import { renewalOf, renewalReasonsOf } from "./renewal";
import { announceRenewal } from "./renewalStore";
import { useSoloTurns } from "./soloStore";

const ID = "solo";
/** Fights count from the moment the page was opened: one before a reload is never taken for one after it. */
export const soloTable = syncCharacters(
  { ...EMPTY_CAMPAIGN_STATE, fights: Date.now() },
  [ID],
);
export type SoloAction = Extract<
  CampaignAction,
  {
    type:
      | "startCombat"
      | "endCombat"
      | "endTurn"
      | "setEnergyHold"
      | "answerRenewal";
  }
>;

export function soloStep(
  before: CampaignState,
  character: Character,
  action: SoloAction,
) {
  let state = applyAction(before, action, () => ID);
  let next = character;
  const apply = (values: Parameters<typeof withResourceValues>[1]) => {
    if (Object.keys(values).length) next = withResourceValues(next, values);
  };
  countTurnRenewals(action, before, state, (participantId, count) => {
    const subject = state.participants[0];
    if (!subject || subject.id !== participantId) return;
    const { values, renewal } = count(subject, sheetRenewalOf(next).facts);
    state = applyAction(
      state,
      { type: "renewalCounted", participantId, renewal },
      () => ID,
    );
    apply(values);
  });
  if (before.combat && !state.combat)
    apply(fightEndValues(sheetRenewalOf(next).facts));
  return { state, character: next };
}

export function sendSolo(before: CampaignState, action: CampaignAction) {
  if (
    action.type !== "startCombat" &&
    action.type !== "endCombat" &&
    action.type !== "endTurn" &&
    action.type !== "setEnergyHold" &&
    action.type !== "answerRenewal"
  )
    return false;
  const soloTurns = useSoloTurns.getState();
  const { character, replaceCharacter } = useCharacterStore.getState();
  if ((soloTurns ?? soloTable) !== before) return false;
  const next = soloStep(before, character, action);
  useSoloTurns.setState(next.state, true);
  if (next.character !== character) {
    replaceCharacter(next.character);
    const change = renewalOf(
      resourceSnapshotOf(character),
      resourceSnapshotOf(next.character),
      renewalReasonsOf(before, next.state, ID),
    );
    if (change) announceRenewal(change);
  }
  return true;
}
