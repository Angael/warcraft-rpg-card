import type { Meta, StoryObj } from "@storybook/react-vite";
import { Crosshair, Flame, Move, Shield, Sword } from "lucide-react";
import { SimpleGrid, Stack, TONES, Text } from "../primitives";
import { Stat } from "./Stat";

const meta = {
  title: "Shared/Composites/Stat",
  component: Stat,
  args: {
    label: "Pancerz",
    value: 14,
    icon: <Shield size={16} />,
    tone: "warning",
    hint: "Suma pancerza ze wszystkich slotów.",
    layout: "stack",
    size: "md",
    framed: true,
  },
  argTypes: {
    tone: { control: "select", options: [undefined, ...TONES] },
    layout: { control: "inline-radio", options: ["stack", "split", "center"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Stat>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const BattleMetrics: Story = {
  render: () => (
    <SimpleGrid minColWidth={190} spacing="sm">
      <Stat
        label="Zasięg strzału"
        value="30 j"
        icon={<Crosshair size={16} />}
        tone="info"
        hint="Zasięg broni dystansowej."
      />
      <Stat
        label="Odwaga"
        value={6}
        icon={<Flame size={16} />}
        tone="warning"
      />
      <Stat
        label="Ruch"
        value="4.5 j"
        icon={<Move size={16} />}
        tone="success"
      />
      <Stat label="Atak" value="62%" icon={<Sword size={16} />} tone="accent" />
    </SimpleGrid>
  ),
};

export const Layouts: Story = {
  render: () => (
    <Stack gap="md">
      <Text size="sm" color="muted">
        split · characteristics
      </Text>
      <SimpleGrid minColWidth={120} spacing="sm">
        {(["SIŁ", "ZRE", "WYT", "INT", "CHA"] as const).map((k, i) => (
          <Stat key={k} layout="split" size="lg" label={k} value={30 + i * 4} />
        ))}
      </SimpleGrid>
      <Text size="sm" color="muted">
        center · scale cells
      </Text>
      <SimpleGrid cols={5} spacing="sm">
        {["-20", "-10", "0", "+10", "+20"].map((v, i) => (
          <Stat
            key={v}
            layout="center"
            size="sm"
            value={v}
            label={["Mały", "Niski", "Średni", "Duży", "Wielki"][i]}
          />
        ))}
      </SimpleGrid>
    </Stack>
  ),
};
