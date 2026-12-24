import type { Meta, StoryObj } from "@storybook/react-vite";
import { CampaignCard } from "./CampaignCard";

const meta = {
  title: "Composites/Campaign/CampaignCard",
  component: CampaignCard,
  args: {
    campaign: {
      id: "1",
      name: "Mroczny Portal",
      role: "gm",
      gmName: "Marek",
      characterCount: 4,
      inCombat: true,
      mySlugs: [],
    },
  },
} satisfies Meta<typeof CampaignCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const InCombat: Story = {};
export const Playing: Story = {
  args: {
    campaign: { ...meta.args.campaign, role: "player", inCombat: false },
  },
};
