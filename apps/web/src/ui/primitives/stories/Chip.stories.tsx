import type { Meta, StoryObj } from "@storybook/react-vite";
import { CircleHelp, Coins, Flame, Sword } from "lucide-react";
import { useState } from "react";
import { Chip, ChipGroup, Stack, TONES, Text, Tooltip } from "../index";

const meta = {
  title: "Primitives/Chip",
  component: Chip,
  args: { children: "Ogień", size: "md" },
  argTypes: {
    tone: { control: "select", options: [undefined, ...TONES] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Chip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Facts: Story = {
  render: () => (
    <Stack gap="sm">
      <Text size="sm" color="muted">
        `label` + value: inline facts and tile counters.
      </Text>
      <ChipGroup>
        <Chip label="Rasa">Krasnolud</Chip>
        <Chip label="Poziom">3</Chip>
        <Chip
          tone="accent"
          label={
            <>
              <Sword size={12} /> Obrażenia
            </>
          }
        >
          1k10 + 2
        </Chip>
        <Chip
          tone="warning"
          label={
            <>
              <Coins size={12} /> Cena
            </>
          }
        >
          12 sz
        </Chip>
        <Tooltip label="Wyjaśnienie zasady w dymku.">
          <Chip
            label="Darmowe PU"
            tabIndex={0}
            style={{ cursor: "help" }}
            rightSection={<CircleHelp size={12} />}
          >
            4
          </Chip>
        </Tooltip>
      </ChipGroup>
      <ChipGroup>
        {(["sm", "md", "lg"] as const).map((size) => (
          <Chip key={size} size={size} label="Wykorzystane PU">
            {size}
          </Chip>
        ))}
      </ChipGroup>
    </Stack>
  ),
};

export const Tones: Story = {
  render: () => (
    <ChipGroup>
      <Chip>neutral (unset)</Chip>
      {TONES.map((tone) => (
        <Chip key={tone} tone={tone}>
          {tone}
        </Chip>
      ))}
    </ChipGroup>
  ),
};

export const Links: Story = {
  render: () => (
    <ChipGroup>
      {["Kowal", "Alchemik", "Zielarz"].map((name) => (
        <Chip key={name} component="a" href="#" size="sm">
          {name}
        </Chip>
      ))}
      <Chip component="a" href="#" size="lg" leftSection={<Flame size={15} />}>
        Zdolności
      </Chip>
    </ChipGroup>
  ),
};

function ToggleDemo() {
  const [active, setActive] = useState<string | null>(null);
  const cats = [
    ["Broń", 42],
    ["Pancerz", 18],
    ["Mikstury", 9],
  ] as const;
  return (
    <ChipGroup>
      <Chip active={active === null} onClick={() => setActive(null)}>
        Wszystkie
      </Chip>
      {cats.map(([c, n]) => (
        <Chip
          key={c}
          active={active === c}
          onClick={() => setActive(active === c ? null : c)}
          rightSection={<span style={{ opacity: 0.7 }}>{n}</span>}
        >
          {c}
        </Chip>
      ))}
    </ChipGroup>
  );
}

export const Toggles: Story = { render: () => <ToggleDemo /> };
