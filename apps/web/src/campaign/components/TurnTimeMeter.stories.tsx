import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { TurnTimeMeter } from "./TurnTimeMeter";

const meta = {
  title: "Composites/Campaign/TurnTimeMeter",
  component: TurnTimeMeter,
  args: { spent: 0.5, onChange: () => {} },
  render: function Render(args) {
    const [spent, setSpent] = useState(args.spent);
    return <TurnTimeMeter {...args} spent={spent} onChange={setSpent} />;
  },
} satisfies Meta<typeof TurnTimeMeter>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Fresh: Story = { args: { spent: 0 } };
export const Half: Story = {};
export const Full: Story = { args: { spent: 1 } };
/** An extra half turn spent: the third segment, in the warning tone. */
export const Over: Story = { args: { spent: 1.5 } };
/** The dock's size: no visible label, smaller segments. */
export const Compact: Story = { args: { compact: true } };
