import type { Meta, StoryObj } from "@storybook/react-vite";
import { Progress, Stack, TONES, Text } from "../index";

const meta = {
  title: "Shared/Primitives/Progress",
  component: Progress,
  args: { value: 45, tone: "accent", size: "sm", "aria-label": "Postęp" },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100 } },
    tone: { control: "select", options: TONES },
    size: { control: "inline-radio", options: ["xs", "sm", "md"] },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 420 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Progress>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const TonesAndSizes: Story = {
  render: () => (
    <Stack gap="sm">
      {TONES.map((tone, i) => (
        <Stack key={tone} gap={4}>
          <Text size="xs" color="muted">
            {tone}
          </Text>
          <Progress
            value={15 + i * 12}
            tone={tone}
            size={(["xs", "sm", "md"] as const)[i % 3]}
            aria-label={tone}
          />
        </Stack>
      ))}
    </Stack>
  ),
};
