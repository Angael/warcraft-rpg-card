import type { Meta, StoryObj } from "@storybook/react-vite";
import { Coins, Swords, Weight } from "lucide-react";
import { Stack, TONES, Text } from "../primitives";
import { FactStrip, Readout } from "./Readout";

const meta = {
  title: "Shared/Composites/Readout",
  component: Readout,
  args: { label: "Wykorzystane PU", value: 12, size: "md", align: "start" },
  argTypes: {
    tone: { control: "select", options: [undefined, ...TONES] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    align: { control: "inline-radio", options: ["start", "end"] },
  },
} satisfies Meta<typeof Readout>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithMeter: Story = {
  args: { label: "PU alchemii", value: 3, max: 5, tone: "magic" },
};

/** One line, for dialog headers. */
export const Inline: Story = {
  args: {
    label: "Wolne PU",
    value: 7,
    size: "sm",
    tone: "accent",
    inline: true,
  },
};

export const Strip: Story = {
  render: () => (
    <Stack gap="lg">
      <Text size="sm" color="muted">
        FactStrip: hero facts and header counters, ruled instead of boxed.
      </Text>
      <FactStrip>
        <Readout size="sm" label="Rasa" value="Sethrakowie" />
        <Readout size="sm" label="Poziom" value={10} />
        <Readout
          size="sm"
          label="Darmowe PU"
          value={3}
          tone="accent"
          hint="PU do wydania wyłącznie na umiejętności podstawowe."
        />
      </FactStrip>
      <FactStrip>
        <Readout
          icon={<Swords size={13} />}
          label="Obrażenia"
          value="d6+1/20 STR"
          tone="accent"
        />
        <Readout icon={<Coins size={13} />} label="Cena" value="30 srebra" />
        <Readout icon={<Weight size={13} />} label="Waga" value="1 j." />
      </FactStrip>
    </Stack>
  ),
};
