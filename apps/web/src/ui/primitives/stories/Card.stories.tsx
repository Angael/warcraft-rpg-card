import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Card, Group, SimpleGrid, Stack, Text, Title } from "../index";

const meta = {
  title: "Shared/Primitives/Card",
  component: Card,
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Surfaces: Story = {
  render: () => (
    <SimpleGrid minColWidth={240} keepEmptyColumns>
      {(["panel", "inset", "float"] as const).map((surface) => (
        <Card key={surface} surface={surface}>
          <Stack gap="xs">
            <Group justify="space-between">
              <Title order={4}>{surface}</Title>
              <Badge size="sm">surface</Badge>
            </Group>
            <Text size="sm" color="muted">
              Surface for{" "}
              {surface === "panel"
                ? "sheet tiles"
                : surface === "inset"
                  ? "nested blocks"
                  : "popovers"}
              .
            </Text>
          </Stack>
        </Card>
      ))}
      <Card interactive>
        <Text weight="bold">interactive</Text>
        <Text size="sm" color="muted">
          Hover lift for clickable cards.
        </Text>
      </Card>
    </SimpleGrid>
  ),
};
