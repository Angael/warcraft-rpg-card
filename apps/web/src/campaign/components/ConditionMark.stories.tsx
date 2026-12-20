import { Group, Stack, Text } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ConditionMark } from "./ConditionMark";

const meta = {
  title: "Composites/Campaign/ConditionMark",
  component: ConditionMark,
  args: { condition: 0.35, name: "Ogr strażnik" },
} satisfies Meta<typeof ConditionMark>;
export default meta;
type Story = StoryObj<typeof meta>;

export const One: Story = {};

/** Every step the API sends, from full health to down. Hover for the word. */
export const Scale: Story = {
  render: () => (
    <Stack gap="md">
      {(["md", "sm"] as const).map((size) => (
        <Group key={size} gap="xs">
          {Array.from({ length: 21 }, (_, i) => (20 - i) / 20).map((c) => (
            <ConditionMark key={c} condition={c} name="Ogr" size={size} />
          ))}
        </Group>
      ))}
      <Text size="xs" color="muted">
        From 100% down to 0%, in steps of 5%
      </Text>
    </Stack>
  ),
};
