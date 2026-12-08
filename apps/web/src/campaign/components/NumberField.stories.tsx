import { Readout } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { NumberField } from "./NumberField";

const meta = {
  title: "Composites/Campaign/NumberField",
  component: NumberField,
  args: { value: 12, "aria-label": "Zdrowie", onCommit: () => {} },
} satisfies Meta<typeof NumberField>;
export default meta;

/** Saves on Enter or when you leave the field: the meter moves only then. */
export const InReadout: StoryObj<typeof meta> = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return (
      <Readout
        label="Zdrowie"
        max={40}
        amount={value ?? 0}
        value={<NumberField {...args} value={value} onCommit={setValue} />}
      />
    );
  },
};
