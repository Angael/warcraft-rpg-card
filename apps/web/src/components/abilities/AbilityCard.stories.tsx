import { useCharacterStore } from "@/store/characterStore";
import { createDefaultCharacter } from "@/types/character";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";
import { AbilityCard } from "./AbilityCard";

const ORZEZWIENIE =
  "Czerpiesz z zasobów magii otaczającego świata. Przywracasz wybranemu sojusznikowi Energię. Nie można użyć na sobie. Można użyć w jednej turze obok innej zdolności. Można użyć raz na 4 tury.\n\nTyp: natychmiastowe\nCzas rzucania: darmowe\nWartość: 1d4 Energii\nKoszt: 1 Energii\nZasięg: 10\nSzansa: UM + 10";
const FORMA_KOTA =
  "Przemienia Druida w postać drapieżnego Kota, który jest niezwykle niebezpieczny. Powrót do postaci bazowej zabiera 0,5 tury.\n\nTyp: transformacja\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne\nŻycie: forma bazowa\nObrażenia: 1d10+1/15 AGY [fizyczne]\nZasięg ruchów: +0/+0/+1\nMożna wykonywać jedynie zdolności z księgi Dzikości oraz typu „Inne”. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku.";
const FORMA_KOBRY =
  "Przemienia Druida w Formę Kobry. Powrót do postaci bazowej zabiera 0,5 tury.\n\nW tej formie trafienia krytyczne nakładają Jad Węża, która zada celowi na początku jego tury 1d4 prawdziwych obrażeń (utrzymuje się przez 2 kolejne tury celu).\n\nForma zapewnia również podstawowe efekty Formy Kota i Niedźwiedzia, oraz umożliwia użycie talentu „Strzał Kobry” łowcy jako strzał bronią miotaną (szansa BS+MBB+5). Obrażenia w czasie „Strzału Kobry” równe są wartości Jadu Węża, oraz liczą się jako objęcie istoty tym jadem (na potrzeby synergii).\n\nMożna wykonywać jedynie zdolności z księgi Dzikości oraz typu „Inne”. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku.";

const meta = {
  title: "Composites/AbilityCard",
  component: AbilityCard,
  args: {
    values: { STR: 52, AGY: 38, INT: 31, SPT: 45, CHA: 40, PER: 38, UM: 42 },
    abilityIndex: 0,
    readOnly: true,
    ability: {
      abilityId: "school:odnowienie:orzezwienie",
      name: "Orzeźwienie",
      description: ORZEZWIENIE,
      isPassive: false,
      puCost: 0,
      helperNote: "",
      source: "Odnowienie",
      sourceCategory: "school",
    },
    derived: {
      legacy: false,
      chanceBonuses: [],
      stats: [
        {
          field: "cost",
          label: "Koszt",
          value: "brak",
          changed: { was: "1 Energii", sources: ["Talent (poziom 5)"] },
        },
        { field: "castTime", label: "Czas rzucania", value: "darmowe" },
        {
          field: "cooldown",
          label: "Odnowienie",
          value: "raz na 5 tur",
          changed: { was: "raz na 4 tury", sources: ["Talent (poziom 5)"] },
        },
        { field: "range", label: "Zasięg", value: "10 j." },
      ],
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
/** A path turned the ability into another one: its own name and text, the base stats. */
export const Transformed: Story = {
  args: {
    ability: {
      ...meta.args.ability,
      abilityId: "school:dzikosc:forma_kota",
      name: "Forma Kobry",
      description: FORMA_KOTA,
      source: "Dzikość",
    },
    derived: {
      legacy: false,
      chanceBonuses: [],
      rename: "Forma Kobry",
      text: FORMA_KOBRY,
      stats: [
        { field: "cost", label: "Koszt", value: "brak" },
        { field: "castTime", label: "Czas rzucania", value: "1 tura" },
      ],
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
      stats: [],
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
export const TransformedBattle: Story = {
  args: { ...Transformed.args, variant: "battle" },
};

const OKRZYK_BITEWNY =
  "Zwiększasz szansę na sukces pierwszej akcji twojej [w obecnej turze] i twoich sojuszników [w ich kolejnej turze] o 10.\n\nTyp: natychmiastowe, okrzyk\nCzas rzucania: darmowe\nKoszt: 1 Triumfu\nZasięg: 3+1/20 CHA\nSzansa: pewne";

/** Sets the store's Triumf (CHA 40: rule maximum 6) so "Użyj" has something to pay from. */
function TriumfFixture({
  children,
  current,
}: {
  children: ReactNode;
  current: number;
}) {
  useLayoutEffect(() => {
    const previous = useCharacterStore.getState().character;
    const base = createDefaultCharacter();
    useCharacterStore.setState({
      character: {
        ...base,
        characteristics: {
          ...base.characteristics,
          CHA: { ...base.characteristics.CHA, base: 40 },
        },
        resources: {
          ...base.resources,
          other: { name: "Triumf", current, max: 6 },
        },
      },
    });
    return () => {
      useCharacterStore.setState({ character: previous });
    };
  }, [current]);
  return children;
}
const withTriumf = (current: number) => (Story: () => ReactNode) => (
  <TriumfFixture current={current}>
    <Story />
  </TriumfFixture>
);

const okrzyk = {
  variant: "battle" as const,
  ability: {
    ...meta.args.ability,
    abilityId: "ability:orez:okrzyk_bitewny",
    name: "Okrzyk bitewny",
    description: OKRZYK_BITEWNY,
    source: "Oręż",
  },
  derived: {
    legacy: false,
    chanceBonuses: [],
    stats: [],
    modifications: [],
    cost: [{ resource: "triumph" as const, amount: 1 }],
  },
};

/** Battle view: "Użyj" pays 1 Triumfu from the tracked Triumf. */
export const BattleUseTriumf: Story = {
  args: okrzyk,
  decorators: [withTriumf(2)],
};
/** No Triumf left: "Użyj" is off and its tooltip says why. */
export const BattleUseTriumfEmpty: Story = {
  args: okrzyk,
  decorators: [withTriumf(0)],
};
