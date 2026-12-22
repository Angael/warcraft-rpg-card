import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  MOCK_CHARACTER_ID,
  MOCK_CHARACTER_PARTICIPANT,
  MOCK_NPC,
  MOCK_RENEWAL,
  mockCampaign,
} from "../mockCampaign";
import { FightPanelView } from "./FightPanel";

const meta = {
  title: "Composites/Campaign/FightPanel",
  component: FightPanelView,
  args: {
    view: mockCampaign(MOCK_CHARACTER_ID),
    me: MOCK_CHARACTER_PARTICIPANT,
    renewal: MOCK_RENEWAL,
    onRenewal: () => {},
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

/** Two effects at work, one of them stops the natural point; no statuses, so the row stands alone. */
export const RenewalChanged: Story = {
  args: {
    me: {
      ...MOCK_CHARACTER_PARTICIPANT,
      statuses: [],
      ended: [],
      renewal: {
        on: [
          { id: "ability:cien:siec_mysli" },
          { id: "ability:walka:naplyw_adrenaliny", left: 2 },
        ],
      },
    },
  },
};
