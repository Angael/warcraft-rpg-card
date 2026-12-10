import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pips } from "./Pips";

const meta = {
  title: "Shared/Composites/Pips",
  component: Pips,
  args: { label: "Ranga", value: 2, max: 5 },
} satisfies Meta<typeof Pips>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
/** One rank free from the class, two bought, the last two need a higher level. */
export const GrantedAndLocked: Story = {
  args: { value: 3, granted: 1, cap: 3 },
};
