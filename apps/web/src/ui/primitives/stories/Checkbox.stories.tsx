import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox, Stack } from "../index";

const meta = {
  title: "Shared/Primitives/Checkbox",
  component: Checkbox,
  args: { label: "Thrall" },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <Stack gap="sm">
      <Checkbox label="Niezaznaczony" />
      <Checkbox label="Zaznaczony" defaultChecked />
      <Checkbox label="Część zaznaczona" indeterminate />
      <Checkbox
        label="Z opisem"
        description="Orkowie · Szaman · zapisano 1.01.2026"
        defaultChecked
      />
      <Checkbox label="Zablokowany" disabled />
    </Stack>
  ),
};
