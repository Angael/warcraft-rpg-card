import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_TODAY, MOCK_WORLD } from "../mockWorld";
import { UpcomingEvents } from "./UpcomingEvents";

const meta = {
  title: "Composites/Campaign/World/UpcomingEvents",
  component: UpcomingEvents,
  args: {
    events: MOCK_WORLD.events,
    today: MOCK_TODAY,
    isGm: true,
    onOpen: () => {},
    isAllOpen: false,
    onAllOpen: () => {},
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 340 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UpcomingEvents>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Nearest: Story = {};
export const All: Story = { args: { isAllOpen: true } };
export const Nothing: Story = { args: { events: [] } };
