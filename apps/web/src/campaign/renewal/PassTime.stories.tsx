import { Card } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Elapsed } from "@wrpg/campaign";
import { MOCK_WORLD } from "../world/mockWorld";
import { PassTime, type PassTimeProps } from "./PassTime";
import type { TimeGain } from "./TimeGains";

const gainsOf = ({ minutes, newDay }: Elapsed): TimeGain[] => [
  { pool: "health", by: Math.floor(minutes / 480) },
  { pool: "energy", by: "max" },
  { pool: "stamina", by: minutes < 12 ? minutes : "max" },
  { pool: "triumph", by: Math.min(9, Math.floor(minutes / 30)) },
  { pool: "preparationPoints", by: newDay ? "max" : 0 },
];
const meta = {
  title: "Composites/Campaign/PassTime",
  component: PassTime,
  args: {
    world: MOCK_WORLD,
    gainsOf,
    onPass: (): ReturnType<PassTimeProps["onPass"]> => true,
    onFix: () => {},
  },
  decorators: [
    (Story) => (
      <Card padding="md" style={{ width: 380, maxWidth: "100%" }}>
        <Story />
      </Card>
    ),
  ],
} satisfies Meta<typeof PassTime>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Evening: Story = {};
/** Other parts of the day come next. */
export const Morning: Story = {
  args: { world: { ...MOCK_WORLD, minute: 9 * 60 } },
};
export const OnlyCalendar: Story = {
  args: { world: { ...MOCK_WORLD, features: { calendar: true } } },
};
/** Only how long, and the way to the calendar. */
export const WithoutWorld: Story = {
  args: { world: undefined, settingsUrl: "/campaigns/mock/settings" },
};
/** Press anything. */
export const Failing: Story = { args: { onPass: () => false } };
