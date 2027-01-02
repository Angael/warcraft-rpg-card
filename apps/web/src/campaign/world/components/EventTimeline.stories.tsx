import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_TODAY, MOCK_WORLD } from "../mockWorld";
import { EventTimeline } from "./EventTimeline";

const meta = {
  title: "Composites/Campaign/World/EventTimeline",
  component: EventTimeline,
  args: {
    events: MOCK_WORLD.events,
    today: MOCK_TODAY,
    isGm: true,
    onOpen: () => {},
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 340 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EventTimeline>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Waits of days, months and years. */
export const Sparse: Story = {};
