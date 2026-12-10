import type { Meta, StoryObj } from "@storybook/react-vite";
import { Text, Tooltip, TooltipSurface } from "../primitives";
import { Breakdown } from "./Breakdown";

const meta = {
  title: "Shared/Composites/Breakdown",
  component: Breakdown,
  args: {
    title: "Trafienie",
    rows: [
      { label: "Walka Wręcz (WS)", value: "31" },
      { label: "Mistrzostwo Broni Białej (ranga 3)", value: "+30" },
    ],
    total: { label: "Razem", value: "61%" },
  },
  decorators: [
    (Story) => (
      <TooltipSurface style={{ width: 320, padding: "12px 14px" }}>
        <Story />
      </TooltipSurface>
    ),
  ],
} satisfies Meta<typeof Breakdown>;
export default meta;
type Story = StoryObj<typeof meta>;

export const HitChance: Story = {};

export const SkillRank: Story = {
  args: {
    title: "Wiedza o Świecie",
    rows: [
      { heading: true, label: "Ranga 2" },
      { label: "Klasa: Druid", value: "ranga 1", sub: true },
      { label: "Kupione za PU", value: "+1", sub: true },
      { label: "Premia z rangi", value: "+20" },
      { label: "Rasa: Nocny elf", value: "+5" },
    ],
    total: { label: "Szansa", value: "55%" },
  },
};

export const InTooltip: Story = {
  decorators: [
    (Story) => (
      <div style={{ padding: 120 }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Tooltip size="sm" content={<Breakdown {...args} />}>
      <Text as="span">Najedź: 61%</Text>
    </Tooltip>
  ),
};
