import type { Meta, StoryObj } from "@storybook/react-vite";
import { Cross, HandFist, Star, Zap } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Card, Stack, TONES, Text, type Tone } from "../primitives";
import { NudgeSlider } from "./NudgeSlider";

const meta = {
  title: "Shared/Composites/NudgeSlider",
  component: NudgeSlider,
  args: {
    name: "Zdrowie",
    value: 23,
    max: 40,
    tone: "danger",
    onChange: () => {},
  },
  argTypes: {
    tone: { control: "select", options: TONES },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 340, paddingTop: 32 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NudgeSlider>;
export default meta;
type Story = StoryObj<typeof meta>;

function Live({
  name,
  initial,
  max,
  tone,
  icon,
}: {
  name: string;
  initial: number;
  max: number;
  tone: Tone;
  icon?: ReactNode;
}) {
  const [value, setValue] = useState(initial);
  return (
    <NudgeSlider
      name={name}
      label={
        <Text size="xs" weight="bold" uppercase color="muted">
          {name}
        </Text>
      }
      value={value}
      max={max}
      tone={tone}
      icon={icon}
      onChange={setValue}
    />
  );
}

/** Drag the bar (anywhere) left/right, tap it for the exact-value dialog, or tap/hold −/+. */
export const Playground: Story = {
  render: (args) => (
    <Live
      name={args.name}
      initial={args.value}
      max={args.max}
      tone={args.tone ?? "accent"}
    />
  ),
};

/** The sidebar's resource block: every pool shares the same gesture. */
export const ResourcePanel: Story = {
  render: () => (
    <Card padding="md">
      <Stack gap="md">
        <Live
          name="Zdrowie"
          initial={23}
          max={40}
          tone="danger"
          icon={<Cross size={16} />}
        />
        <Live
          name="Mana"
          initial={12}
          max={12}
          tone="info"
          icon={<Zap size={16} />}
        />
        <Live
          name="Gniew"
          initial={2}
          max={8}
          tone="accent"
          icon={<HandFist size={16} />}
        />
        <Live
          name="Triumf"
          initial={0}
          max={120}
          tone="magic"
          icon={<Star size={16} />}
        />
      </Stack>
    </Card>
  ),
};
