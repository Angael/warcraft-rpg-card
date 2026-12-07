import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_CHARACTER_ID, MOCK_NPC, mockCampaign } from "../mockCampaign";
import { CombatStripView } from "./CombatStrip";

const meta = {
  title: "Composites/Campaign/CombatStrip",
  component: CombatStripView,
  args: {
    view: mockCampaign(MOCK_CHARACTER_ID),
    participantId: MOCK_CHARACTER_ID,
    onSend: async () => {},
  },
} satisfies Meta<typeof CombatStripView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const OwnTurn: Story = {};
export const Waiting: Story = { args: { view: mockCampaign(MOCK_NPC.id) } };
/** Statuses stay in sight after the fight. */
export const OutsideCombat: Story = {
  args: {
    view: {
      ...mockCampaign(MOCK_NPC.id),
      state: { ...mockCampaign(MOCK_NPC.id).state, combat: null },
    },
  },
};
