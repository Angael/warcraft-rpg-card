/** A campaign in the middle of a fight, for the stories of the campaign components. */
import type { CampaignView, Participant } from "@wrpg/campaign";

export const MOCK_CHARACTER_ID = "character:1:grommash";

export const MOCK_CHARACTER_PARTICIPANT: Participant = {
  id: MOCK_CHARACTER_ID,
  kind: "character",
  initiative: 17,
  inCombat: true,
  statuses: [
    {
      id: "s1",
      name: "Spowolnienie",
      note: "Ruch krótszy o 2 j.",
      turns: 2,
      tone: "warning",
      keywordId: "keyword:spowolnienie_x_y",
    },
    {
      id: "s2",
      name: "Błogosławieństwo",
      note: "+5 do testów Odwagi",
      turns: null,
      tone: "success",
    },
  ],
  ended: ["Ogłuszenie"],
};

export const MOCK_NPC: Participant = {
  id: "npc:1",
  kind: "npc",
  name: "Ogr strażnik",
  initiative: 12,
  inCombat: true,
  statuses: [],
  ended: [],
  health: { current: 14, max: 40 },
};

export const mockCampaign = (activeId: string): CampaignView => ({
  id: "mock",
  name: "Mroczny Portal",
  role: "player",
  gmName: "Marek",
  version: 1,
  state: {
    combat: { round: 3, activeId },
    participants: [MOCK_CHARACTER_PARTICIPANT, MOCK_NPC],
  },
  characters: [
    {
      participantId: MOCK_CHARACTER_ID,
      ownerName: "Ala",
      isMine: true,
      name: "Grommash",
      savedAt: "2026-01-01T00:00:00Z",
    },
  ],
});
