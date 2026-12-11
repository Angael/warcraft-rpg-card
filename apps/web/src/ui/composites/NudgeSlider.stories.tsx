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
  compact,
}: {
  name: string;
  initial: number;
  max: number;
  tone: Tone;
  icon?: ReactNode;
  compact?: boolean;
}) {
  const [value, setValue] = useState(initial);
  return (
    <NudgeSlider
      name={name}
      label={
        compact ? null : (
          <Text size="xs" weight="semibold" color="muted">
            {name}
          </Text>
        )
      }
      compact={compact}
      hint={
        compact
          ? { title: name, label: "Przeciągnij albo kliknij, aby zmienić." }
          : undefined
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

/** Bars side by side: no buttons and no label, so the name is in the tooltip. */
export const Compact: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 8,
      }}
    >
      <Live
        compact
        name="Zdrowie"
        initial={23}
        max={40}
        tone="danger"
        icon={<Cross size={14} />}
      />
      <Live
        compact
        name="Gniew"
        initial={2}
        max={8}
        tone="accent"
        icon={<HandFist size={14} />}
      />
      <Live
        compact
        name="Mana"
        initial={112}
        max={120}
        tone="info"
        icon={<Zap size={14} />}
      />
    </div>
  ),
};

export const ReadOnly: Story = {
  args: {
    compact: true,
    icon: <Cross size={14} />,
    hint: { title: "Zdrowie", label: "Ile obrażeń jeszcze wytrzyma." },
    onChange: undefined,
  },
};
