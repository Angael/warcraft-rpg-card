import type { Meta, StoryObj } from "@storybook/react-vite";
import { AbilityCard } from "./AbilityCard";

const meta = {
  title: "Composites/AbilityCard",
  component: AbilityCard,
  args: {
    abilityIndex: 0,
    readOnly: true,
    ability: {
      abilityId: "school:odnowienie:orzezwienie",
      name: "Orzeźwienie",
      description:
        "Czerpiesz z zasobów magii otaczającego świata. Przywracasz wybranemu sojusznikowi 1d4 Energii.",
      isPassive: false,
      puCost: 0,
      helperNote: "",
      source: "Odnowienie",
      sourceCategory: "school",
    },
    derived: {
      legacy: false,
      chanceBonuses: [],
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
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 560 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AbilityCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Modified: Story = {};
export const Renamed: Story = {
  args: {
    ability: {
      ...meta.args.ability,
      abilityId: "school:dzikosc:forma_kota",
      name: "Forma Kobry",
      description: "Przemienia Druida w postać drapieżnego Kota.",
      source: "Dzikość",
    },
    derived: {
      legacy: false,
      chanceBonuses: [],
      rename: "Forma Kobry",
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
  },
};
export const Legacy: Story = {
  args: {
    ability: {
      ...meta.args.ability,
      abilityId: "school:prawa_mikstur:specyficzne_wywary",
      name: "Specyficzne Wywary",
      description: "Pasywna zdolność alchemiczna.",
      isPassive: true,
    },
    derived: {
      legacy: true,
      chanceBonuses: [],
      chips: [],
      modifications: [],
    },
  },
};
/** A GM's change kept as the player's note under the rule text (formulas resolve). */
export const WithNote: Story = {
  args: {
    noteEditable: true,
    ability: {
      ...meta.args.ability,
      helperNote:
        "MG: przywraca Energię także rzucającemu (ORAZ SOBIE).\nSzansa: UM + 10",
    },
  },
};
export const WithNoteBattle: Story = {
  args: { ...WithNote.args, noteEditable: false, variant: "battle" },
};
/** No note yet: the card offers "Dodaj notatkę". */
export const Editable: Story = {
  args: { noteEditable: true, readOnly: false },
};
export const Custom: Story = {
  args: {
    readOnly: false,
    noteEditable: true,
    isCustom: true,
    onEdit: () => {},
    derived: undefined,
    ability: {
      ...meta.args.ability,
      abilityId: undefined,
      name: "Błogosławieństwo Elune",
      description: "Dar od MG: raz na sesję przerzut testu Woli.",
      isPassive: true,
      source: "",
      sourceCategory: "custom",
    },
  },
};
export const Battle: Story = { args: { variant: "battle" } };
