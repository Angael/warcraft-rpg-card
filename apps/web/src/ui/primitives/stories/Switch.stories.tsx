import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack, Switch } from "../index";

const meta = {
  title: "Shared/Primitives/Switch",
  component: Switch,
  args: { label: "Grupuj zdolności" },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <Stack gap="sm">
      <Switch label="Wyłączony" />
      <Switch label="Włączony" defaultChecked />
      <Switch label="Zablokowany" disabled />
      <Switch label="Zablokowany, włączony" disabled defaultChecked />
    </Stack>
  ),
};
