import type { Meta, StoryObj } from "@storybook/react-vite";
import { Crown, Shield, Sparkles } from "lucide-react";
import { Group, IconMark, Stack, TONES, Text } from "../index";

const meta = {
  title: "Shared/Primitives/IconMark",
  component: IconMark,
  args: {
    children: <Shield size={16} />,
    tone: "accent",
    variant: "light",
    size: "md",
    shape: "rounded",
  },
  argTypes: {
    tone: { control: "select", options: TONES },
    variant: {
      control: "inline-radio",
      options: ["light", "filled", "outline"],
    },
    size: { control: "inline-radio", options: ["xs", "sm", "md", "lg", "xl"] },
    shape: { control: "inline-radio", options: ["rounded", "circle"] },
  },
} satisfies Meta<typeof IconMark>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Tones: Story = {
  render: () => (
    <Stack gap="sm">
      {(["light", "filled", "outline"] as const).map((variant) => (
        <Group key={variant} gap="sm">
          <Text size="xs" color="muted" style={{ width: 60 }}>
            {variant}
          </Text>
          {TONES.map((tone) => (
            <IconMark key={tone} tone={tone} variant={variant}>
              <Sparkles size={16} />
            </IconMark>
          ))}
        </Group>
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Group gap="sm" align="flex-end">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size, i) => (
        <IconMark key={size} size={size} tone="accent" variant="filled">
          <Crown size={12 + i * 3} />
        </IconMark>
      ))}
      <IconMark size="lg" shape="circle" tone="info">
        <Shield size={18} />
      </IconMark>
    </Group>
  ),
};
