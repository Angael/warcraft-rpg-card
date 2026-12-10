import type { Meta, StoryObj } from "@storybook/react-vite";
import { Shield, WandSparkles } from "lucide-react";
import { IconButton, SimpleGrid, Text } from "../primitives";
import { Readout } from "./Readout";
import { Stat } from "./Stat";
import { UiTile } from "./UiTile";

const meta = {
  title: "Shared/Composites/UiTile",
  component: UiTile,
  args: {
    title: "Obrona i Reakcje",
    titleIcon: <Shield size={18} />,
    description: "Wartości wyliczone z cech i ekwipunku.",
    collapsible: true,
    defaultExpanded: true,
  },
  render: (args) => (
    <UiTile {...args}>
      <SimpleGrid minColWidth={160} spacing="sm">
        <Stat label="Parada" value="42%" />
        <Stat label="Unik" value="38%" />
        <Stat label="Koncentracja" value="51%" />
      </SimpleGrid>
    </UiTile>
  ),
} satisfies Meta<typeof UiTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithCounter: Story = {
  args: {
    title: "Umiejętności Magiczne",
    titleIcon: <WandSparkles size={18} />,
    description: undefined,
    rightSection: (
      <Readout
        label="Umiejętności magiczne"
        value="34%"
        tone="magic"
        align="end"
      />
    ),
  },
};

export const WithAction: Story = {
  args: {
    collapsible: false,
    rightSection: (
      <IconButton tooltip="Edytuj" variant="light">
        ✎
      </IconButton>
    ),
  },
};

export const Untitled: Story = {
  render: () => (
    <UiTile>
      <Text size="sm">A tile without a title is just a panel Card.</Text>
    </UiTile>
  ),
};

/** Phone width: the counter wraps under a title that can't share its line, and the description keeps the full width. */
export const NarrowWithCounterAndDescription: Story = {
  args: {
    title: "Umiejętności Magiczne",
    titleIcon: <WandSparkles size={18} />,
    description: "Zarządzaj aktywnymi i pasywnymi zdolnościami postaci.",
    rightSection: <Readout label="Wykorzystane PU" value={12} align="end" />,
  },
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
};
