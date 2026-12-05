import type { Meta, StoryObj } from "@storybook/react-vite";
import { AbilityStats } from "./AbilityStats";

const meta = {
  title: "Composites/AbilityStats",
  component: AbilityStats,
  args: {
    values: null,
    stats: [
      { key: "typ", label: "Typ", value: "natychmiastowe" },
      { key: "czas", label: "Czas rzucania", value: "darmowe" },
      { key: "wartosc", label: "Wartość", value: "1d4 Energii" },
      {
        key: "koszt",
        label: "Koszt",
        value: "brak",
        changed: { was: "1 Energii", sources: ["Talent (poziom 5)"] },
      },
      {
        key: "cooldown",
        label: "Odnowienie",
        value: "raz na 5 tur",
        changed: { was: "raz na 4 tury", sources: ["Talent (poziom 5)"] },
      },
      { key: "zasieg", label: "Zasięg", value: "10" },
      { key: "szansa", label: "Szansa", value: "UM + 10" },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 560 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AbilityStats>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Orzeźwienie with Symbioza: cost and cooldown changed by the talent. */
export const Changed: Story = {};
export const Compact: Story = { args: { compact: true } };
/** "+5 Oręż" style book bonus added to the Szansa row (character values make it a number). */
export const ChanceBonus: Story = {
  args: {
    values: { UM: 42 },
    chanceBonuses: [{ label: "Talent (poziom 10)", amount: 5 }],
  },
};
