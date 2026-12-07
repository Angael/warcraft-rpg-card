import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { NumberField } from "./NumberField";

const meta = {
  title: "Composites/Campaign/NumberField",
  component: NumberField,
  args: { value: 12, label: "Inicjatywa", onCommit: () => {} },
} satisfies Meta<typeof NumberField>;
export default meta;

/** Saves on Enter or when you leave the field. */
export const Field: StoryObj<typeof meta> = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return (
      <NumberField
        {...args}
        value={value}
        onCommit={setValue}
        description={`Zapisane: ${value ?? "puste"}`}
      />
    );
  },
};
