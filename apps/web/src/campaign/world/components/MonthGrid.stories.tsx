import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_DATED_NOTES, MOCK_TODAY, MOCK_WORLD } from "../mockWorld";
import { MonthGrid } from "./MonthGrid";

const meta = {
  title: "Composites/Campaign/World/MonthGrid",
  component: MonthGrid,
  args: {
    year: 33,
    month: 3,
    today: MOCK_TODAY,
    selected: MOCK_TODAY + 3,
    events: MOCK_WORLD.events,
    notes: MOCK_DATED_NOTES,
    isGm: true,
    onSelect: () => {},
    onOpenEvent: () => {},
    onOpenNote: () => {},
    onAddEvent: () => {},
    onMakeToday: () => {},
  },
} satisfies Meta<typeof MonthGrid>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Wide: Story = {};
/** On a phone the days have marks instead of titles. */
export const Narrow: Story = {
  decorators: [
    (Story) => (
      <div style={{ width: 370 }}>
        <Story />
      </div>
    ),
  ],
};
