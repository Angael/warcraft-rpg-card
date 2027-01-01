/** A campaign's spring for the stories: events of everybody, a storm and two pinned notes. */
import {
  type CampaignNote,
  type CampaignWorld,
  type WorldEvent,
  dayOf,
} from "@wrpg/campaign";
import { MOCK_CHARACTER_ID, mockCampaign } from "../mockCampaign";

export const MOCK_TODAY = dayOf({ year: 33, month: 3, date: 14 });

const event = (
  id: string,
  ahead: number,
  title: string,
  extra: Partial<WorldEvent> = {},
): WorldEvent => ({
  id,
  day: MOCK_TODAY + ahead,
  icon: "ship",
  color: "teal",
  title,
  ...extra,
});

export const MOCK_WORLD: CampaignWorld = {
  features: { calendar: true, time: true, weather: true },
  day: MOCK_TODAY,
  minute: 20 * 60 + 30,
  weather: { kind: "storm", note: "Ślady zmywa deszcz" },
  events: [
    event("event-ship", -2, "Statek wypływa z Theramore"),
    event("event-council", 3, "Narada z Jainą Proudmoore", {
      icon: "handshake",
      color: "blue",
      text: "W wieży, bez broni. Zabrać list od Thralla.",
    }),
    event("event-ransom", 9, "Ostatni dzień okupu za kapitana", {
      icon: "coins",
      color: "orange",
      byId: MOCK_CHARACTER_ID,
    }),
    event("event-attack", 9, "Atak na port", {
      icon: "swords",
      color: "red",
      secret: true,
    }),
  ],
};

const pinned = (id: string, title: string, ahead: number): CampaignNote => ({
  id,
  title,
  parentId: null,
  kind: "note",
  text: "",
  sharedAt: null,
  day: MOCK_TODAY + ahead,
});
export const MOCK_DATED_NOTES: CampaignNote[] = [
  pinned("note-today", "Co zaszło w porcie", 0),
  pinned("note-council", "Plan rozmowy z Jainą", 3),
];

export const mockWorldCampaign = (role: "gm" | "player") => {
  const view = mockCampaign(MOCK_CHARACTER_ID, role);
  return {
    ...view,
    state: { ...view.state, combat: null, world: MOCK_WORLD },
  };
};
