/**
 * Why: the order of play as a player asks about it, "who is next?": the one on turn first, then everybody after
 * them, with the place where the next round begins.
 * Use in: TurnDock and FightBar. Keep out: moving the turn (packages/campaign).
 */
import type { CampaignState, Participant } from "@wrpg/campaign";

export interface QueueEntry {
  participant: Participant;
  /** The first one who plays in the next round. */
  opensRound: boolean;
}

/** Between fights: everybody, in list order. */
export const turnQueue = ({
  combat,
  participants,
}: CampaignState): QueueEntry[] => {
  if (!combat)
    return participants.map((participant) => ({
      participant,
      opensRound: false,
    }));
  const playing = participants.filter((p) => p.inCombat);
  const from = Math.max(
    0,
    playing.findIndex((p) => p.id === combat.activeId),
  );
  return [...playing.slice(from), ...playing.slice(0, from)].map(
    (participant, index) => ({
      participant,
      opensRound: from > 0 && index === playing.length - from,
    }),
  );
};
