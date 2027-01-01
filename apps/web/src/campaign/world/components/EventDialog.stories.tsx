import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_TODAY, MOCK_WORLD } from "../mockWorld";
import { EventDialog } from "./EventDialog";

const meta = {
  title: "Composites/Campaign/World/EventDialog",
  component: EventDialog,
  args: {
    day: MOCK_TODAY,
    hasTime: true,
    canHide: true,
    onSave: () => {},
    onRemove: () => {},
    onClose: () => {},
  },
} satisfies Meta<typeof EventDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const New: Story = {};
export const Player: Story = { args: { canHide: false, hasTime: false } };
export const Edit: Story = { args: { event: MOCK_WORLD.events[1] } };
