import { resolveAbility } from "@/domain/abilities/handbookAbilities";
import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AbilityCard } from "./AbilityCard";

const ORZEZWIENIE =
  "Czerpiesz z zasobów magii otaczającego świata. Przywracasz wybranemu sojusznikowi Energię. Nie można użyć na sobie. Można użyć w jednej turze obok innej zdolności. Można użyć raz na 4 tury.\n\nTyp: natychmiastowe\nCzas rzucania: darmowe\nWartość: 1d4 Energii\nKoszt: 1 Energii\nZasięg: 10\nSzansa: UM + 10";
const FORMA_KOTA =
  "Przemienia Druida w postać drapieżnego Kota, który jest niezwykle niebezpieczny. Powrót do postaci bazowej zabiera 0,5 tury.\n\nTyp: transformacja\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne\nŻycie: forma bazowa\nObrażenia: 1d10+1/15 AGY [fizyczne]\nZasięg ruchów: +0/+0/+1\nMożna wykonywać jedynie zdolności z księgi Dzikości oraz typu „Inne”. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku.";
const FORMA_KOBRY =
  "Przemienia Druida w Formę Kobry. Powrót do postaci bazowej zabiera 0,5 tury.\n\nW tej formie trafienia krytyczne nakładają Jad Węża, która zada celowi na początku jego tury 1d4 prawdziwych obrażeń (utrzymuje się przez 2 kolejne tury celu).\n\nForma zapewnia również podstawowe efekty Formy Kota i Niedźwiedzia, oraz umożliwia użycie talentu „Strzał Kobry” łowcy jako strzał bronią miotaną (szansa BS+MBB+5). Obrażenia w czasie „Strzału Kobry” równe są wartości Jadu Węża, oraz liczą się jako objęcie istoty tym jadem (na potrzeby synergii).\n\nMożna wykonywać jedynie zdolności z księgi Dzikości oraz typu „Inne”. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku.";

const meta = {
  title: "Sheet/Abilities/AbilityCard",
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
/** A path took it away: the card says which. */
export const Lost: Story = {
  args: {
    derived: {
      ...meta.args.derived,
      lostBy: ["Ścieżka: Druid Kła (poziom 1)"],
    },
  },
};
/** The talent that opened Krąg III is gone; the bought ability stays. */
export const ClosedCircle: Story = {
  args: { derived: { ...meta.args.derived, closedCircle: "Krąg III" } },
};
/** Two use limits: the shorter period shows in the side column, the tooltip has both. */
export const TwoUseLimits: Story = {
  args: {
    ability: resolveAbility({
      abilityId: "ability:draenei_draenei_z_exodaru:dar_naaru",
    }),
    derived: undefined,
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

/** A sustained cost: the side column shows "6 +…", the tooltip has the whole cost. */
export const SustainedCost: Story = {
  args: {
    ability: {
      ...meta.args.ability,
      description: ORZEZWIENIE.replace(
        "Koszt: 1 Energii",
        "Koszt: 6 Energii + 3 Energii za każdą turę podtrzymania",
      ),
    },
    derived: { ...meta.args.derived, stats: [], modifications: [] },
  },
};

/** A quest has no prose: its task and reward are the card. */
export const Quest: Story = {
  args: {
    ability: resolveAbility({
      abilityId: "talent:lotr:5:czesty_konsument",
      bought: false,
    }),
    derived: undefined,
  },
};

/** Points the app does not count: a mark under the name says so, its hint says what to do. */
export const Manual: Story = {
  args: {
    ability: resolveAbility({
      abilityId: "ability:zakazana_ksiega_nekromancji:udreczone_fragmenty",
      bought: true,
      grantedBySourceIds: [],
    }),
    derived: undefined,
  },
};
/** The app counts the ability, only its last step is the player's. */
export const PartlyManual: Story = {
  args: {
    ability: resolveAbility({
      abilityId: "ability:cien:forma_cienia",
      bought: true,
      grantedBySourceIds: [],
    }),
    derived: undefined,
  },
};

export const Stance: Story = {
  loaders: [loadDalinar],
  decorators: [withCharacter],
  args: {
    ability: resolveAbility({ abilityId: "ability:orez:stan_bitewny" }),
    noteEditable: true,
    derived: undefined,
  },
};

/** Grows with levels: the chip beside the type sets from which one; the note button sits in the card's margin. */
export const WithAdvances: Story = {
  loaders: [loadDalinar],
  decorators: [withCharacter],
  args: {
    ability: resolveAbility({ abilityId: "ability:dzikosc:forma_wrony" }),
    noteEditable: true,
    derived: {
      legacy: false,
      chanceBonuses: [],
      stats: [],
      modifications: [],
      gainedAt: 5,
      advances: 5,
      isBought: true,
    },
  },
};
/** Bought before the app kept the level. */
export const AdvancesLevelUnknown: Story = {
  ...WithAdvances,
  args: {
    ...WithAdvances.args,
    derived: {
      legacy: false,
      chanceBonuses: [],
      stats: [],
      modifications: [],
      isBought: true,
    },
  },
};
