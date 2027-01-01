import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_DATED_NOTES, MOCK_TODAY, MOCK_WORLD } from "../mockWorld";
import { DayPanel } from "./DayPanel";

const on = (day: number) => ({
  day,
  events: MOCK_WORLD.events.filter((event) => event.day === day),
  notes: MOCK_DATED_NOTES.filter((note) => note.day === day),
});
const meta = {
  title: "Composites/Campaign/World/DayPanel",
  component: DayPanel,
  args: {
    ...on(MOCK_TODAY + 3),
    today: MOCK_TODAY,
    upcoming: MOCK_WORLD.events.slice(1),
    hasTime: true,
    authorOf: ({ byId }) => (byId ? "Grommash" : undefined),
    canEdit: ({ byId }) => byId !== "nobody",
    onAdd: () => {},
    onEdit: () => {},
    onOpenNote: () => {},
    onSelect: () => {},
    gm: { onMakeToday: () => {}, onAddNote: () => {}, onPinNote: () => {} },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DayPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const GameMaster: Story = {};
/** A player's event, a secret one of the GM and the feast of the day. */
export const Busy: Story = { args: on(MOCK_TODAY + 9) };
export const Player: Story = { args: { gm: undefined, canEdit: () => false } };
export const Empty: Story = { args: { ...on(MOCK_TODAY + 1), upcoming: [] } };
