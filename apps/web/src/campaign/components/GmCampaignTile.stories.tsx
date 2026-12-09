import type { Meta, StoryObj } from "@storybook/react-vite";
import { GmCampaignTile } from "./GmCampaignTile";

const meta = {
  title: "Composites/Campaign/GmCampaignTile",
  component: GmCampaignTile,
  args: {
    campaign: { name: "Testwood", characterCount: 2, inCombat: false },
    onOpen: () => {},
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 300 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof GmCampaignTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Quiet: Story = {};
export const InCombat: Story = {
  args: {
    campaign: {
      name: "Mroczny Portal nad Bagnami Smutku",
      characterCount: 4,
      inCombat: true,
    },
  },
};
export const Empty: Story = {
  args: {
    campaign: { name: "Nowa kampania", characterCount: 0, inCombat: false },
  },
};
