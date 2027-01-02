import type { Meta, StoryObj } from "@storybook/react-vite";
import { mockCampaign } from "../mockCampaign";
import { mockWorldCampaign } from "../world/mockWorld";
import { PlayerHead } from "./PlayerHead";

const meta = {
  title: "Composites/Campaign/PlayerHead",
  component: PlayerHead,
  args: { view: mockWorldCampaign("player") },
} satisfies Meta<typeof PlayerHead>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithCalendar: Story = {};
/** The table is the only view. */
export const WithoutCalendar: Story = { args: { view: mockCampaign("npc:1") } };
