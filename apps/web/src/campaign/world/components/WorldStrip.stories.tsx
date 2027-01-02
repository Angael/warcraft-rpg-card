import type { Meta, StoryObj } from "@storybook/react-vite";
import { mockCampaign } from "../../mockCampaign";
import { MOCK_WORLD, mockWorldCampaign } from "../mockWorld";
import { WorldStrip } from "./WorldStrip";

const gm = mockWorldCampaign("gm");
const meta = {
  title: "Composites/Campaign/World/WorldStrip",
  component: WorldStrip,
  args: { view: gm, onSend: () => {} },
} satisfies Meta<typeof WorldStrip>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The hour and the weather open their editors. */
export const GameMaster: Story = {};
export const Player: Story = { args: { view: mockWorldCampaign("player") } };
export const OnlyCalendar: Story = {
  args: {
    view: {
      ...gm,
      state: {
        ...gm.state,
        world: { ...MOCK_WORLD, features: { calendar: true } },
      },
    },
  },
};
/** Everything off: nothing at all. */
export const Off: Story = { args: { view: mockCampaign("npc:1") } };
