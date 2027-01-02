import type { Meta, StoryObj } from "@storybook/react-vite";
import { CampaignBanner } from "./CampaignBanner";

const meta = {
  title: "Composites/Campaign/CampaignBanner",
  component: CampaignBanner,
  args: {
    name: "Mroczny Portal",
    about: "Prowadzisz tę kampanię",
    onRename: async () => true,
    onCover: async () => true,
  },
} satisfies Meta<typeof CampaignBanner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Gm: Story = {};
export const LongName: Story = {
  args: { name: "Cienie nad Kalimdorem: powrót ostatniego króla Lordaeronu" },
};
export const Player: Story = {
  args: {
    about: "Prowadzi Marek",
    onRename: undefined,
    onCover: undefined,
  },
};
