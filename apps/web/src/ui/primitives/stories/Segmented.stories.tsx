import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Segmented, Stack, Text } from "../index";

const meta = {
  title: "Shared/Primitives/Segmented",
  component: Segmented,
  args: {
    "aria-label": "Rodzaj",
    value: "active",
    onChange: () => {},
    options: [
      { value: "active", label: "Aktywna" },
      { value: "passive", label: "Pasywna" },
    ],
  },
} satisfies Meta<typeof Segmented>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <Segmented {...args} value={value} onChange={setValue} />;
  },
};

export const FilterWithCounts: Story = {
  render: () => {
    const [value, setValue] = useState("all");
    return (
      <Stack gap="sm" style={{ maxWidth: 360 }}>
        <Text size="sm" color="muted">
          `fullWidth` + `count`: a list filter in a narrow column.
        </Text>
        <Segmented
          aria-label="Pokaż"
          size="sm"
          fullWidth
          value={value}
          onChange={setValue}
          options={[
            { value: "all", label: "Wszystkie", count: 86 },
            { value: "owned", label: "Posiadane", count: 20 },
            { value: "available", label: "Do wykupienia", count: 45 },
          ]}
        />
      </Stack>
    );
  },
};
