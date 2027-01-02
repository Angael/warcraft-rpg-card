import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_TODAY, MOCK_WORLD } from "../mockWorld";
import { EventDetails } from "./EventDetails";

const meta = {
  title: "Composites/Campaign/World/EventDetails",
  component: EventDetails,
  args: {
    event: MOCK_WORLD.events[1]!,
    today: MOCK_TODAY,
    isGm: true,
    onShowDay: () => {},
    onEdit: () => {},
    onClose: () => {},
  },
} satisfies Meta<typeof EventDetails>;
export default meta;
type Story = StoryObj<typeof meta>;

export const GameMaster: Story = {};
export const SomebodyElses: Story = {
  args: { isGm: false, author: "Grommash", onEdit: undefined },
};
