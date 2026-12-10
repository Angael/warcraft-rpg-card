import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card, Divider, Group, SimpleGrid, Stack, Text } from "../index";

const meta = { title: "Shared/Primitives/Layout" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const Block = ({ label }: { label: string }) => (
  <Card surface="inset" padding="xs">
    <Text size="sm">{label}</Text>
  </Card>
);

export const StackAndGroup: Story = {
  render: () => (
    <Stack gap="lg">
      <Text weight="bold">Stack gap="sm"</Text>
      <Stack gap="sm">
        <Block label="A" />
        <Block label="B" />
        <Block label="C" />
      </Stack>
      <Divider />
      <Text weight="bold">Group justify="space-between"</Text>
      <Group justify="space-between">
        <Block label="Left" />
        <Block label="Right" />
      </Group>
      <Text weight="bold">Group grow</Text>
      <Group grow gap="xs">
        <Block label="1" />
        <Block label="2" />
        <Block label="3" />
      </Group>
      <Divider label="Divider with label" />
    </Stack>
  ),
};

export const ResponsiveGrid: Story = {
  render: () => (
    <SimpleGrid minColWidth={160} keepEmptyColumns spacing="sm">
      {Array.from({ length: 8 }, (_, i) => (
        <Block key={i} label={`Item ${i + 1}`} />
      ))}
    </SimpleGrid>
  ),
};
