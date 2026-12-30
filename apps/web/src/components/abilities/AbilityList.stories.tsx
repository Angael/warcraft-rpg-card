import type { DerivedAbilityView } from "@/components/abilities/derivedAbilityView";
import type { ResolvedAbility } from "@/domain/abilities/handbookAbilities";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AbilityList, type AbilityListItem } from "./AbilityList";

/** A sample character's values, so formulas resolve to numbers. */
const values = {
  STR: 52,
  AGY: 38,
  INT: 31,
  SPT: 45,
  CHA: 40,
  PER: 38,
  SM: 10,
  UM: 42,
};

const noEngine: DerivedAbilityView = {
  legacy: false,
  chanceBonuses: [],
  stats: [],
  modifications: [],
};

let next = 0;
const item = (
  name: string,
  description: string,
  extra: Partial<ResolvedAbility> & {
    derived?: Partial<DerivedAbilityView>;
  } = {},
): AbilityListItem => {
  const { derived, ...ability } = extra;
  const index = next++;
  return {
    key: `${name}-${index}`,
    index,
    ability: {
      abilityId: `school:sample:${index}`,
      name,
      description,
      isPassive: false,
      puCost: 1,
      helperNote: "",
      source: "Dzikość",
      sourceCategory: "school",
      ...ability,
    },
    derived: { ...noEngine, ...derived },
  };
};

const druid = [
  item(
    "Druidyczny Sen",
    "Wywołujesz Uśpienie (10) u wybranej istoty. Można użyć raz na 5 tur.\n\nTyp: natychmiastowe\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nZasięg: 12\nSzansa: UM + 10",
    {
      derived: {
        stats: [
          { field: "cooldown", label: "Odnowienie", value: "raz na 5 tur" },
        ],
        chanceBonuses: [{ label: "Talent: Senność", amount: 5 }],
      },
    },
  ),
  item(
    "Orzeźwiająca Moc Natury",
    "Wzmacnia kolejną użytą zdolność „Orzeźwienie”. Efekty utrzymują się na celu do 2 tur.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 4 Energii, 2 Kondycji, 1 Punkt Przygotowania\nSzansa: pewne",
  ),
  item(
    "Dzikość",
    "Zadaje obrażenia magiczne równe atakowi podstawowemu w obecnej formie. Użycie wymaga przebywania w Formie Kota lub Formie Niedźwiedzia.\n\nTyp: pocisk\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nZasięg: 6+1/20 INT\nWartość: 1d10+1/15 AGY [natura]\nSzansa: UM + 19",
  ),
  item(
    "Forma Kobry",
    "Przemienia Druida w Formę Kobry. Powrót do postaci bazowej zabiera 0,5 tury.\n\nW tej formie trafienia krytyczne nakładają Jad Węża, która zada celowi na początku jego tury 1d4 prawdziwych obrażeń.\n\nTyp: transformacja\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne",
    {
      derived: {
        rename: "Forma Kobry",
        stats: [
          {
            field: "cooldown",
            label: "Odnowienie",
            value: "raz na 3 tury",
            changed: { sources: ["Talent (poziom 5)"] },
          },
        ],
        modifications: [
          {
            key: "kobra",
            source: "Ścieżka: Druid Kła (poziom 1)",
            rename: { from: "Forma Kota", to: "Forma Kobry" },
            fields: [],
            unapplied: [],
          },
          {
            key: "talent",
            source: "Talent (poziom 5)",
            fields: ["odnowienie"],
            note: "forma utrzymuje się po utracie przytomności",
            unapplied: [],
          },
        ],
      },
    },
  ),
  item(
    "Mówca zwierząt",
    "Możesz użyć na sobie mocy natury, by przez wybrany okres czasu rozumieć mowę napotkanych zwierząt kręgowych.\n\nTyp: inne\nCzas rzucania: 1 tura\nKoszt: brak",
  ),
  item(
    "Wężowe Formy",
    "„Forma Kota” zmienia się w Formę Kobry, a „Forma Niedźwiedzia” w „Formę Żmiji”.\n\n„Strzał Kobry” (aktywna): wystrzeliwujesz we wroga zatruty pocisk. Zadaje on 1d6 prawdziwych obrażeń przy kontakcie.\n\nTyp: strzał\nCzas rzucania: darmowe\nKoszt: 3 Energii\nSzansa: AGY - 19",
    { isPassive: true },
  ),
  item(
    "Płaczące węże",
    "Zdolności „Żywe Korzenie” i „Strefa Korzeni” oplątują wrogów wężami zamiast korzeni, nakładając Jad Węża przy trafieniu.",
    { isPassive: true },
  ),
  item(
    "Moc natury",
    "Zyskujesz dostęp do 1-wszego i 2-giego kręgu Księgi Wiatru Szamana.",
    { isPassive: true, helperNote: "MG: także krąg 3 od 10 poziomu." },
  ),
];

const warrior = [
  item(
    "Okrzyk obronny",
    "Zwiększasz szansę na sukces kolejnej reakcji twojej i twoich sojuszników o 15. Bonus utrzymuje się 2 tury.\n\nTyp: natychmiastowe, okrzyk\nCzas rzucania: darmowe\nKoszt: 1 Triumfu\nZasięg: 2+1/20 STR\nSzansa: pewne",
    { source: "Wojownik" },
  ),
  item(
    "Szarża",
    "Biegniesz do wroga i uderzasz z rozpędu. Cel zostaje Spętany do końca swojej tury.\n\nTyp: atak\nCzas rzucania: 1 tura\nKoszt: 2 Gniewu i 1 Kondycji\nOdnowienie: raz na 4 tury\nZasięg: 8\nSzansa: UM + 70",
    { source: "Wojownik" },
  ),
  item(
    "Determinacja",
    "Jeżeli postać nie zda testu, otrzymuje ładunek „Determinacji” (maksymalnie 7 ładunków). Postać może zużyć wszystkie zebrane ładunki, by obniżyć wyrzucony wynik o 2 × liczba ładunków.",
    {
      isPassive: true,
      favorite: true,
      helperNote: "Ładunki: 5",
      source: "Wojownik",
    },
  ),
];

const meta = {
  title: "Sheet/Abilities/AbilityList",
  component: AbilityList,
  args: {
    groups: [
      { key: "dzikosc", label: "Dzikość", items: druid },
      { key: "wojownik", label: "Wojownik", items: warrior },
    ],
    mode: "manage",
    values,
  },
  parameters: { layout: "padded" },
} satisfies Meta<typeof AbilityList>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Manage view: spell cards two per row, passives without stats as inscriptions under them. */
export const Manage: Story = {};
/** Ungrouped manage view: one list, cards packed into balanced columns. */
export const Packed: Story = {
  args: {
    groups: [{ key: "all", items: [...druid, ...warrior] }],
    packed: true,
  },
};
/** Battle view: one column, no delete; the note stays editable (counters). */
export const Battle: Story = {
  args: { mode: "battle" },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 520 }}>
        <Story />
      </div>
    ),
  ],
};
/** No character selected: formulas stay as the handbook prints them. */
export const NoCharacter: Story = { args: { values: null } };
