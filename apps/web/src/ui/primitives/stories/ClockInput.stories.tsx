import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ClockInput, Text } from "../index";

const meta = {
  title: "Shared/Primitives/ClockInput",
  component: ClockInput,
  args: { value: 19 * 60, onChange: () => {}, "aria-label": "Godzina" },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return (
      <Text size="xl" weight="bold">
        Spotkanie o{"\u00a0\u00a0\u00a0"}
        <ClockInput {...args} value={value} onChange={setValue} />
      </Text>
    );
  },
} satisfies Meta<typeof ClockInput>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Takes the type around it. Write digits alone: "1930", "7", or paste "7:30 pm". */
export const InText: Story = {};
