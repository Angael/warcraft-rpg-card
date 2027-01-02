import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_WORLD } from "../mockWorld";
import { EventRow } from "./EventRow";

const meta = {
  title: "Composites/Campaign/World/EventRow",
  component: EventRow,
  args: { event: MOCK_WORLD.events[1]!, isGm: true, onOpen: () => {} },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 340 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EventRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithDetails: Story = {};
export const OfPlayer: Story = {
  args: { event: MOCK_WORLD.events[2]!, author: "Grommash", isGm: false },
};
