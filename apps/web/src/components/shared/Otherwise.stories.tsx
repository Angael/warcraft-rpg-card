import type { Meta, StoryObj } from "@storybook/react-vite";
import { OtherwiseLines, OtherwiseMark } from "./Otherwise";

const lines = [
  { label: "W locie", value: "3 / 5 / 11", from: "Zdolność: Forma Wrony +1" },
  { label: "W wodzie", value: "premia +2", from: "Zdolność: Forma Morsa +2" },
];

const meta = {
  title: "Sheet/Shared/Otherwise",
  component: OtherwiseLines,
  args: { lines },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 280 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof OtherwiseLines>;
export default meta;
type Story = StoryObj<typeof meta>;

/** What the tooltip lists. */
export const Lines: Story = {};
/** The asterisk beside a number. */
export const Mark: Story = {
  render: (args) => (
    <span>
      10
      <OtherwiseMark {...args} />
    </span>
  ),
};
