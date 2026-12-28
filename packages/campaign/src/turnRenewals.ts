/** Dispatch a turn's renewal steps in table order, for the API and a standalone sheet.
 * Each call reads the latest pools and answer history. Storage stays with the caller. */
import { type CampaignAction, turnStartedBy } from "./actions.ts";
import {
  type RenewalFacts,
  type RenewalStep,
  answerStep,
  fightStartStep,
  turnEndStep,
  turnStartStep,
} from "./renewal.ts";
import type { CampaignState, Participant } from "./state.ts";

export function countTurnRenewals(
  action: CampaignAction,
  before: CampaignState,
  after: CampaignState,
  renew: (
    participantId: string,
    count: (subject: Participant, facts: RenewalFacts) => RenewalStep,
  ) => void,
) {
  const { combat } = after;
  if (action.type === "answerRenewal")
    renew(action.participantId, (_participant, facts) =>
      // The state before the answer still says what is owed.
      answerStep(
        before.participants.find((p) => p.id === action.participantId) ?? {},
        facts,
        action.ruleId,
        action.yes,
      ),
    );
  if (!before.combat && combat)
    for (const { id: participantId, inCombat } of after.participants)
      if (inCombat) renew(participantId, fightStartStep);
  if (action.type === "endTurn" && before.combat && after !== before)
    renew(before.combat.activeId, turnEndStep);
  const startedId = turnStartedBy(before, action, after);
  if (combat && startedId !== null) {
    // Somebody who came in the middle of the fight opens it with their first turn.
    renew(startedId, fightStartStep);
    renew(startedId, (participant, facts) =>
      turnStartStep(participant, facts, combat.round),
    );
  }
}
