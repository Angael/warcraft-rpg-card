import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_NOTES } from "../mockNotes";
import { NewHandoutCard } from "./NewHandout";

const meta = {
  title: "Composites/Campaign/NewHandoutCard",
  component: NewHandoutCard,
  args: {
    campaignId: "mock",
    gmName: "Marek",
    note: MOCK_NOTES[3]!,
    moreCount: 0,
    onOpen: () => {},
    onDismiss: () => {},
  },
} satisfies Meta<typeof NewHandoutCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const One: Story = {};
export const Several: Story = { args: { moreCount: 2 } };
