import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_CHARACTER_PARTICIPANT } from "../mockCampaign";
import { StatusDialog } from "./StatusDialog";

const meta = {
  title: "Composites/Campaign/StatusDialog",
  component: StatusDialog,
  args: {
    participant: { id: "x", name: "Grommash" },
    onSend: () => {},
    onClose: () => {},
  },
} satisfies Meta<typeof StatusDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Give: Story = {};
export const Change: Story = {
  args: { status: MOCK_CHARACTER_PARTICIPANT.statuses[0] },
};
