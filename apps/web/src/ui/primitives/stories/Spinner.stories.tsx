import type { Meta, StoryObj } from "@storybook/react-vite";
import { Group, Spinner, Text } from "../index";

const meta = {
  title: "Shared/Primitives/Spinner",
  component: Spinner,
} satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <Group gap="sm">
      <Spinner />
      <Text color="accent">
        <Spinner size={22} />
      </Text>
    </Group>
  ),
};
