import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  MOCK_CHARACTER_ID,
  MOCK_CHARACTER_PARTICIPANT,
  MOCK_NPC,
  mockCampaign,
} from "../mockCampaign";
import { FightPanelView } from "./FightPanel";

const withCrowd = (activeId: string) => {
  const view = mockCampaign(activeId);
  return {
    ...view,
    state: {
      ...view.state,
      participants: [
        ...view.state.participants,
        ...["Szaman Krwawej Pięści", "Wilk", "Wilk 2", "Wartownik"].map(
          (name, index) => ({
            ...MOCK_NPC,
            id: `npc:crowd-${index}`,
            kind: index === 3 ? ("npc" as const) : ("enemy" as const),
            name,
          }),
        ),
      ],
    },
  };
};

const meta = {
  title: "Composites/Campaign/FightPanel",
  component: FightPanelView,
  args: {
    view: withCrowd(MOCK_CHARACTER_ID),
    me: MOCK_CHARACTER_PARTICIPANT,
    characters: {},
    onSend: async () => true,
  },
} satisfies Meta<typeof FightPanelView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const OwnTurn: Story = {};
/** The own turn after a 0,5-turn action: the "Czas tury" meter in the header. */
export const OwnTurnTimeSpent: Story = {
  args: { me: { ...MOCK_CHARACTER_PARTICIPANT, turnSpent: 0.5 } },
};
export const Waiting: Story = { args: { view: withCrowd("npc:crowd-1") } };
/** The party, and the player's initiative for the next fight. */
export const BetweenFights: Story = {
  args: {
    view: {
      ...mockCampaign(MOCK_NPC.id),
      state: { ...mockCampaign(MOCK_NPC.id).state, combat: null },
    },
  },
};
