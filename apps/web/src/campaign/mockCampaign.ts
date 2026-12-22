/** A campaign in the middle of a fight, for the stories of the campaign components. */
import {
  type CampaignView,
  type Participant,
  type RenewalFacts,
  renewalFacts,
  stateForPlayers,
} from "@wrpg/campaign";
import type { SheetRenewal } from "./renewal/ownRenewal";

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
  kind: "enemy",
  name: "Ogr strażnik",
  initiative: 12,
  inCombat: true,
  statuses: [],
  ended: [],
  health: { current: 14, max: 40 },
};

export const MOCK_BENCHED_NPC: Participant = {
  ...MOCK_NPC,
  id: "npc:2",
  kind: "npc",
  name: "Wartownik",
  initiative: null,
};

export const mockCampaign = (
  activeId: string,
  role: CampaignView["role"] = "player",
): CampaignView => ({
  id: "mock",
  name: "Mroczny Portal",
  role,
  gmName: "Marek",
  version: 1,
  notesVersion: 0,
  state: ((state) => (role === "gm" ? state : stateForPlayers(state)))({
    combat: { round: 3, activeId },
    participants: [MOCK_CHARACTER_PARTICIPANT, MOCK_NPC],
    bench: [MOCK_BENCHED_NPC],
  }),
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

/** Energia 6/12 and Zdrowie 20/30, with these owned rules. */
export const mockRenewal = (...ids: string[]): SheetRenewal => ({
  facts: renewalFacts(
    { resources: { health: 20, energy: 6, stamina: 8, energyName: "Energia" } },
    { health: 30, energy: 12, stamina: 14, preparationPoints: 3 },
    ids,
  ) as RenewalFacts,
  names: {
    health: "Zdrowie",
    energy: "Energia",
    stamina: "Kondycja",
    other: "Dodatkowy zasób",
    destinyPoints: "Przeznaczenie",
    preparationPoints: "Przygotowanie",
  },
  events: [],
  maxima: [],
  missingPools: [],
  extraName: "",
});
export const MOCK_RENEWAL = mockRenewal();
