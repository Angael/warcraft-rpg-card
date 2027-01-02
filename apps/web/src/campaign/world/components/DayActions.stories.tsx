import type { Meta, StoryObj } from "@storybook/react-vite";
import { DayActions } from "./DayActions";

const meta = {
  title: "Composites/Campaign/World/DayActions",
  component: DayActions,
  args: {
    onAddEvent: () => {},
    notes: { onAdd: () => {}, onFind: () => {} },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 340 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DayActions>;
export default meta;
type Story = StoryObj<typeof meta>;

export const GameMaster: Story = {};
export const Player: Story = { args: { notes: undefined } };
