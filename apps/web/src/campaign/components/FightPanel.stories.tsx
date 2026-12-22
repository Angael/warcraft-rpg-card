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
/** The last status has just run out: it stays until the end of the player's next turn, then the block is gone. */
export const JustEnded: Story = {
  args: { me: { ...MOCK_CHARACTER_PARTICIPANT, statuses: [] } },
};
/** The player's initiative for the next fight. */
export const BetweenFights: Story = {
  args: {
    view: {
      ...mockCampaign(MOCK_NPC.id),
      state: {
        ...mockCampaign(MOCK_NPC.id).state,
        combat: null,
        rolling: true,
      },
    },
  },
};

export const RenewalPaused: Story = {
  args: { me: { ...MOCK_CHARACTER_PARTICIPANT, turnRenewal: 0 } },
};
