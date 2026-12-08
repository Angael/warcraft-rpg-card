import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { TextPad } from "./TextPad";

const meta = {
  title: "Composites/TextPad",
  component: TextPad,
  args: {
    label: "Fobie",
    placeholder: "Brak",
    value: "Ciasne jaskinie.\nPająki większe od psa.",
    onChange: () => {},
  },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <TextPad {...args} value={value} onChange={setValue} />;
  },
} satisfies Meta<typeof TextPad>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {};
export const Empty: Story = { args: { value: "", minRows: 1 } };
