import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_TODAY, MOCK_WORLD } from "../mockWorld";
import { EventsPanel } from "./EventsPanel";

const meta = {
  title: "Composites/Campaign/World/EventsPanel",
  component: EventsPanel,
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
} satisfies Meta<typeof EventsPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Opens at the nearest event. */
export const Nearest: Story = {};
/** Nothing more is coming: it opens at the last one. */
export const OnlyPast: Story = { args: { today: MOCK_TODAY + 2000 } };
export const Nothing: Story = { args: { events: [] } };
