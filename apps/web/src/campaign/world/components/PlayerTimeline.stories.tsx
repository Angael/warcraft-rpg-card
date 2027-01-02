import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_WORLD, mockWorldCampaign } from "../mockWorld";
import { PlayerTimeline } from "./PlayerTimeline";

const view = mockWorldCampaign("player");
const meta = {
  title: "Composites/Campaign/World/PlayerTimeline",
  component: PlayerTimeline,
  args: { view, preview: false, onSend: () => {} },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 400 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PlayerTimeline>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Events: Story = {};
/** Only as tall as it has to be. */
export const Nothing: Story = {
  args: {
    view: {
      ...view,
      state: { ...view.state, world: { ...MOCK_WORLD, events: [] } },
    },
  },
};
