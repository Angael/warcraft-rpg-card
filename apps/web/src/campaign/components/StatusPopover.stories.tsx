import { Button } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";
import { MOCK_CHARACTER_PARTICIPANT } from "../mockCampaign";
import { StatusPopover } from "./StatusPopover";

const meta = {
  title: "Composites/Campaign/StatusPopover",
  component: StatusPopover,
  args: {
    participant: { id: "x", name: "Grommash" },
    onSend: () => {},
    trigger: (
      <Button
        size="compact-sm"
        variant="subtle"
        leftSection={<Plus size={13} />}
      >
        Status
      </Button>
    ),
  },
} satisfies Meta<typeof StatusPopover>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Give: Story = {};
export const Change: Story = {
  args: {
    status: MOCK_CHARACTER_PARTICIPANT.statuses[0],
    trigger: <Button size="compact-sm">Spowolnienie</Button>,
  },
};
