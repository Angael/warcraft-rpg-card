import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_TODAY } from "../mockWorld";
import { PinDay } from "./PinDay";

const meta = {
  title: "Composites/Campaign/World/PinDay",
  component: PinDay,
  args: {
    campaignId: "mock",
    day: MOCK_TODAY + 3,
    today: MOCK_TODAY,
    onPin: () => {},
  },
} satisfies Meta<typeof PinDay>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Pinned: Story = {};
export const NotPinned: Story = { args: { day: undefined } };
