import { ChipGroup } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_CHARACTER_PARTICIPANT } from "../mockCampaign";
import { EndedStatuses, StatusChip } from "./StatusChip";

const [slow, blessing] = MOCK_CHARACTER_PARTICIPANT.statuses;

const meta = {
  title: "Composites/Campaign/StatusChip",
  component: StatusChip,
  args: { status: slow! },
} satisfies Meta<typeof StatusChip>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Timed, without a limit, editable (GM) and just ended. Hover for the note and the rule. */
export const All: Story = {
  render: () => (
    <ChipGroup>
      <StatusChip status={slow!} />
      <StatusChip status={blessing!} />
      <StatusChip status={slow!} onClick={() => {}} />
      <EndedStatuses names={["Ogłuszenie"]} />
    </ChipGroup>
  ),
};
