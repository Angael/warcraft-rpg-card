import { Card } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Elapsed } from "@wrpg/campaign";
import type { TimeGain } from "./TimeGains";
import { TimePassedForm } from "./TimePassed";

const gainsOf = ({ minutes, newDay, newSession }: Elapsed): TimeGain[] => [
  { pool: "health", by: Math.floor(minutes / 480) },
  { pool: "energy", by: minutes ? "max" : 0 },
  { pool: "stamina", by: minutes < 12 ? minutes : "max" },
  { pool: "triumph", by: Math.min(9, Math.floor(minutes / 30)) },
  { pool: "preparationPoints", by: newDay ? "max" : 0 },
  { pool: "destinyPoints", by: newSession ? "max" : 0 },
];
const meta = {
  title: "App shell/Sidebar/TimePassedForm",
  component: TimePassedForm,
  args: { onPass: () => {}, gainsOf },
  decorators: [
    (Story) => (
      <Card padding="md" style={{ width: 360 }}>
        <Story />
      </Card>
    ),
  ],
} satisfies Meta<typeof TimePassedForm>;
export default meta;
type Story = StoryObj<typeof meta>;

/** On a player's own sheet. */
export const Player: Story = {};

export const Sending: Story = {
  args: { sending: true },
};

export const Failed: Story = {
  args: { error: "Nie udało się. Spróbuj ponownie." },
};
