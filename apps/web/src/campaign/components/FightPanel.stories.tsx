import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  MOCK_CHARACTER_ID,
  MOCK_CHARACTER_PARTICIPANT,
  MOCK_NPC,
  mockCampaign,
} from "../mockCampaign";
import { FightPanelView } from "./FightPanel";

const meta = {
  title: "Composites/Campaign/FightPanel",
  component: FightPanelView,
  args: {
    view: mockCampaign(MOCK_CHARACTER_ID),
    me: MOCK_CHARACTER_PARTICIPANT,
    onSend: async () => true,
  },
} satisfies Meta<typeof FightPanelView>;
export default meta;
type Story = StoryObj<typeof meta>;

/** In a fight: the player's own statuses, and the one that just ended. */
export const InFight: Story = {};
/** In a fight without statuses. */
export const NoStatuses: Story = {
  args: { me: { ...MOCK_CHARACTER_PARTICIPANT, statuses: [], ended: [] } },
};
/** The player's initiative for the next fight. */
export const BetweenFights: Story = {
  args: {
    view: {
      ...mockCampaign(MOCK_NPC.id),
      state: { ...mockCampaign(MOCK_NPC.id).state, combat: null },
    },
  },
};

const EFFECTS = [
  {
    entryId: "ability:orez:stan_bitewny",
    name: "Stan bitewny",
    canLeave: true,
  },
  {
    entryId: "ability:x:szal",
    name: "Szał",
    left: "2 tury",
    turns: 2,
    canLeave: false,
  },
];
const COUNTERS = [
  { key: "a#napiecie", name: "Napięcie", value: 2, max: 3 },
  { key: "b#jucha", name: "Jucha", value: 4 },
];

/** The character's own states and counters next to the GM's statuses. */
export const WithEffects: Story = {
  args: { effects: EFFECTS, counters: COUNTERS },
};
/** Outside a campaign: only the character's own effects, shown because something is on. */
export const EffectsWithoutCampaign: Story = {
  args: { view: null, me: null, effects: EFFECTS, counters: COUNTERS },
};
/** No campaign fight, an effect counts turns: "Koniec tury" ends the player's own turn locally. */
export const LocalTurnEnd: Story = {
  args: {
    view: null,
    me: null,
    effects: EFFECTS,
    counters: COUNTERS,
    onEndTurn: () => {},
  },
};
