import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { NameField, NumberField } from "./InlineField";

const meta = {
  title: "Composites/Campaign/InlineField",
  component: NumberField,
  args: {
    value: 12,
    min: -99,
    max: 999,
    "aria-label": "Inicjatywa",
    onCommit: () => {},
  },
} satisfies Meta<typeof NumberField>;
export default meta;

/** Click selects the whole value. Enter or leaving the field saves it, Escape brings the old one back. */
export const NumberStory: StoryObj<typeof meta> = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <NumberField {...args} value={value} onCommit={setValue} />;
  },
};

export const NameStory: StoryObj<typeof meta> = {
  render: () => {
    const [name, setName] = useState("Ogr strażnik");
    return (
      <div style={{ width: 200, paddingLeft: 8 }}>
        <NameField
          aria-label="Nazwa"
          value={name}
          maxLength={60}
          onCommit={setName}
        />
      </div>
    );
  },
};
