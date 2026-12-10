import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ChoiceList } from "../index";

const meta = {
  title: "Shared/Primitives/ChoiceList",
  component: ChoiceList,
  args: {
    "aria-label": "Zdolność startowa",
    value: undefined,
    onChange: () => {},
    options: [
      { value: "a", label: "Szarża", description: "Krąg I · 1 PU" },
      { value: "b", label: "Okrzyk Bojowy", description: "Krąg I · 1 PU" },
      { value: "c", label: "Przełamanie Obrony" },
      { value: "d", label: "Niezłomność", disabled: true },
    ],
  },
} satisfies Meta<typeof ChoiceList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | undefined>("b");
    return <ChoiceList {...args} value={value} onChange={setValue} />;
  },
};
