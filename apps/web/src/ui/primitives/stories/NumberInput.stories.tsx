import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { NumberInput, NumberStepper, Stack, Text } from "../index";

const meta = {
  title: "Shared/Primitives/NumberInput",
  component: NumberInput,
  args: { value: 12, onChange: () => {}, label: "Ilość", min: 0 },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <NumberInput {...args} value={value} onChange={setValue} />;
  },
} satisfies Meta<typeof NumberInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Field: Story = {};
export const Decimal: Story = {
  args: { label: "Waga (j)", value: 1.5, step: 0.1, decimals: 1 },
};

/** Reads as text; hover underlines it, click types over it without moving anything. */
export const Inline: Story = {
  render: () => {
    const [value, setValue] = useState(82);
    return (
      <Text size="xl" weight="bold">
        Masz{" "}
        <NumberInput
          variant="inline"
          aria-label="Srebro"
          min={0}
          value={value}
          onChange={setValue}
        />{" "}
        srebra.
      </Text>
    );
  },
};

export const Stepper: Story = {
  render: () => {
    const [value, setValue] = useState(0);
    return (
      <Stack gap="sm" align="flex-start">
        <NumberStepper
          label="Ekwipunek"
          value={value}
          onChange={setValue}
          step={5}
        />
        <NumberStepper
          label="Tymczasowo"
          value={value}
          onChange={setValue}
          tone="magic"
        />
      </Stack>
    );
  },
};
