import type { Meta, StoryObj } from "@storybook/react-vite";
import { AbilityModifications } from "./AbilityModifications";

const meta = {
  title: "Composites/AbilityModifications",
  component: AbilityModifications,
  args: {
    modifications: [
      {
        key: "symbioza",
        source: "Talent (poziom 5)",
        fields: ["koszt", "odnowienie"],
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
    modifications: [
      {
        key: "kobra",
        source: "Ścieżka: Druid Kła (poziom 1)",
        rename: { from: "Forma Kota", to: "Forma Kobry" },
        fields: [],
        unapplied: [],
      },
    ],
  },
};
export const Unapplied: Story = {
  args: {
    modifications: [
      {
        key: "pijak",
        source: "Talent (poziom 10)",
        fields: [],
        unapplied: ["bez kosztu Energii"],
      },
    ],
  },
};
export const Compact: Story = { args: { compact: true } };
