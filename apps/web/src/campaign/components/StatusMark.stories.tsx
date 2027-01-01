import { createDefaultCharacter } from "@/types/character";
import { Group } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_CHARACTER_PARTICIPANT } from "../mockCampaign";
import {
  EndedStatuses,
  StanceMark,
  StatusMark,
  StatusName,
  UnconsciousMark,
} from "./StatusMark";

const [slow, blessing] = MOCK_CHARACTER_PARTICIPANT.statuses;

const meta = {
  title: "Composites/Campaign/StatusMark",
  component: StatusMark,
  args: { status: slow! },
} satisfies Meta<typeof StatusMark>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Timed, without a limit, editable (GM), worked out by the app and just ended. Hover for the rule. */
export const All: Story = {
  render: () => (
    <Group gap="md">
      <StatusMark status={slow!} />
      <StatusMark status={blessing!} />
      <StatusMark status={slow!} editor={(button) => button} />
      <StanceMark
        character={{
          ...createDefaultCharacter(),
          activeStanceId: "ability:orez:stan_bitewny",
        }}
      />
      <UnconsciousMark />
      <StatusName tone="warning">Powalenie</StatusName>
      <EndedStatuses names={["Ogłuszenie"]} />
    </Group>
  ),
};
