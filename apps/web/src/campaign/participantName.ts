/** The name a participant is shown under: an NPC's own, or the character's from its save. */
import type { CampaignView, Participant } from "@wrpg/campaign";

export const participantName = (
  view: CampaignView,
  { id, name }: Participant,
): string =>
  name ?? view.characters.find((c) => c.participantId === id)?.name ?? "Postać";
