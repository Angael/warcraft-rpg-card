import type { Meta, StoryObj } from "@storybook/react-vite";
import { AbilityModifications } from "./AbilityModifications";

const meta = {
  title: "Composites/AbilityModifications",
  component: AbilityModifications,
  args: {
    chips: [
      { key: "cost", label: "Koszt", value: "brak" },
      { key: "castTime", label: "Rzucanie", value: "darmowe" },
      { key: "cooldown", label: "Odnowienie", value: "raz na 5 tur" },
      { key: "range", label: "Zasięg", value: "10 j." },
    ],
    modifications: [
      {
        key: "symbioza",
        source: "Talent (poziom 5)",
        change: "raz na 5 tur; bez kosztu Energia",
        note: "przywraca Energię zarówno sojusznikowi, jak i rzucającemu Druidowi",
        unapplied: [],
      },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 420 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AbilityModifications>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Symbiosis: Story = {};
export const Rename: Story = {
  args: {
    chips: [],
    modifications: [
      {
        key: "kobra",
        source: "Ścieżka: Druid Kła (poziom 1)",
        change: "nazwa: Forma Kobry",
        note: "W tej formie trafienia krytyczne nakładają Jad Węża.",
        unapplied: [],
      },
    ],
  },
};
export const Unapplied: Story = {
  args: {
    chips: [],
    modifications: [
      {
        key: "pijak",
        source: "Talent (poziom 10)",
        change: "",
        unapplied: ["bez kosztu Energia"],
      },
    ],
  },
};
export const Compact: Story = { args: { compact: true } };
