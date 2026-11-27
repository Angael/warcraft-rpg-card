import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Card, Group, SimpleGrid, Stack, Text, Title } from "../index";

const meta = { title: "Primitives/Card", component: Card } satisfies Meta<
  typeof Card
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Tones: Story = {
  render: () => (
    <SimpleGrid minColWidth={240}>
      {(["panel", "inset", "float"] as const).map((tone) => (
        <Card key={tone} tone={tone}>
          <Stack gap="xs">
            <Group justify="space-between">
              <Title order={4}>{tone}</Title>
              <Badge size="sm">tone</Badge>
            </Group>
            <Text size="sm" c="dimmed">
              Surface for{" "}
              {tone === "panel"
                ? "sheet tiles"
                : tone === "inset"
                  ? "nested blocks"
                  : "popovers"}
              .
            </Text>
          </Stack>
        </Card>
      ))}
      <Card interactive>
        <Text fw={700}>interactive</Text>
        <Text size="sm" c="dimmed">
          Hover lift for clickable cards.
        </Text>
      </Card>
    </SimpleGrid>
  ),
};
