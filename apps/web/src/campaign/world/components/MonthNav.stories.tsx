import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_TODAY, MOCK_WORLD } from "../mockWorld";
import { MonthNav } from "./MonthNav";

const meta = {
  title: "Composites/Campaign/World/MonthNav",
  component: MonthNav,
  args: {
    year: 33,
    month: 3,
    today: MOCK_TODAY,
    events: MOCK_WORLD.events,
    onShow: () => {},
    onToday: () => {},
  },
} satisfies Meta<typeof MonthNav>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Near: Story = {};
/** The GM picked another day. */
export const OtherDay: Story = { args: { onMakeToday: () => {} } };
export const BeforePortal: Story = { args: { year: -10_000, month: 10 } };
