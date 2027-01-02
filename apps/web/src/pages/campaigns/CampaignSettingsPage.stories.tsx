import { mockWorldCampaign } from "@/campaign/world/mockWorld";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SettingsContent } from "./CampaignSettingsPage";

const gm = { ...mockWorldCampaign("gm"), inviteCode: "k7Qm2xVb" };
const meta = {
  title: "App shell/Ustawienia kampanii",
  component: SettingsContent,
  args: {
    view: gm,
    campaign: {
      status: "ready",
      view: gm,
      characters: {},
      offline: false,
    },
  },
} satisfies Meta<typeof SettingsContent>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Gm: Story = {};
export const NewCampaign: Story = {
  args: {
    view: {
      ...gm,
      characters: [],
      state: { ...gm.state, participants: [], world: undefined },
    },
  },
};
export const Player: Story = { args: { view: mockWorldCampaign("player") } };
