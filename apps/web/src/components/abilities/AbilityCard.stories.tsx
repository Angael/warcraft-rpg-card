import { MOCK_CHARACTER_PARTICIPANT } from "@/campaign/mockCampaign";
import { resolveAbility } from "@/domain/abilities/handbookAbilities";
import { useCharacterStore } from "@/store/characterStore";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Participant } from "@wrpg/campaign";
import type { CombatState } from "@wrpg/campaign";
import {
  type ComponentProps,
  type ReactElement,
  type ReactNode,
  useLayoutEffect,
} from "react";
import { AbilityCard } from "./AbilityCard";
import { AbilityUseStage, type FightLink } from "./useAbilityUse";

type AbilityCardProps = ComponentProps<typeof AbilityCard>;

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

const USE_ABILITY = {
  ...meta.args.ability,
  description: ORZEZWIENIE.replace("Koszt: 1 Energii", "Koszt: 3 Energii")
    .replace("Czas rzucania: darmowe", "Czas rzucania: 1 tura")
    .replace(" Można użyć w jednej turze obok innej zdolności.", ""),
};

const USE_DERIVED = {
  legacy: false,
  chanceBonuses: [],
  modifications: [],
  stats: [
    { field: "cost", label: "Koszt", value: "3 Energii" },
    { field: "castTime", label: "Czas rzucania", value: "1 tura" },
    { field: "cooldown", label: "Odnowienie", value: "raz na 4 tury" },
    { field: "range", label: "Zasięg", value: "10 j." },
  ],
  mechanics: {
    cost: [{ resource: "energy", amount: 3 }],
    castTime: { turns: 1 },
    cooldown: { every: 4, unit: "turn" },
  },
} satisfies NonNullable<AbilityCardProps["derived"]>;

const POOLS = {
  energy: 12,
  stamina: 6,
  health: 30,
  preparation: 1,
  other: 0,
  otherName: "",
};

const fightWith = (me: Partial<Participant>, isMine = true) => ({
  me: { ...MOCK_CHARACTER_PARTICIPANT, ...me },
  isMine,
  send: async () => true,
});

const staged =
  (stage: { fight: FightLink | null; values: typeof POOLS }) =>
  (Story: () => ReactElement) => (
    <AbilityUseStage.Provider value={stage}>
      <Story />
    </AbilityUseStage.Provider>
  );

/** The owner's active ability: "Użyj" in the header pays the cost (and in a fight, turn time and cooldown). */
export const UseReady: Story = {
  args: {
    usable: true,
    variant: "battle",
    ability: USE_ABILITY,
    derived: USE_DERIVED,
  },
  decorators: [staged({ fight: fightWith({}), values: POOLS })],
};
/** Never blocked: too little Energy and no turn time left mute the button; the tooltip lists why. */
export const UseMuted: Story = {
  args: UseReady.args,
  decorators: [
    staged({
      fight: fightWith({ turnSpent: 0.5 }),
      values: { ...POOLS, energy: 1 },
    }),
  ],
};
/** A cooldown from the campaign fight sits quietly beside the button. */
export const UseOnCooldown: Story = {
  args: UseReady.args,
  decorators: [
    staged({
      fight: fightWith({
        cooldowns: [
          {
            key: meta.args.ability.abilityId,
            name: "Orzeźwienie",
            turns: 2,
          },
        ],
      }),
      values: POOLS,
    }),
  ],
};
/** Wide card on the abilities tab, outside a fight: only the cost counts. */
export const UseManage: Story = {
  args: { usable: true, ability: USE_ABILITY, derived: USE_DERIVED },
  decorators: [staged({ fight: null, values: POOLS })],
};

/** Puts a fight state on the store's character for the card to read. */
function WithBattle({
  battle,
  children,
}: { battle: CombatState; children: ReactNode }) {
  useLayoutEffect(() => {
    const previous = useCharacterStore.getState().character;
    useCharacterStore.setState({ character: { ...previous, battle } });
    return () => {
      useCharacterStore.setState({ character: previous });
    };
  }, [battle]);
  return <>{children}</>;
}

const STANCE = "ability:orez:stan_bitewny";
const STANCE_BATTLE: CombatState = {
  active: [{ entryId: STANCE }],
  counters: {},
  turn: [],
  fired: {},
};

/** A state that is on: "aktywna" in the header, the use button pressed; pressing it again leaves the state. */
export const ActiveStance: Story = {
  args: {
    usable: true,
    variant: "battle",
    ability: resolveAbility({ abilityId: STANCE, bought: true }),
    derived: {
      legacy: false,
      chanceBonuses: [],
      modifications: [],
      stats: [{ field: "castTime", label: "Czas rzucania", value: "1 tura" }],
      mechanics: { cost: [], castTime: { turns: 1 } },
    },
  },
  decorators: [
    (Story) => (
      <WithBattle battle={STANCE_BATTLE}>
        <Story />
      </WithBattle>
    ),
    staged({ fight: null, values: POOLS }),
  ],
};

/** A combat state adds to the chance: the number is in the info tone, its tooltip names the stance; the mark
 *  beside it lists what the app leaves to the table. */
export const CombatChance: Story = {
  args: {
    derived: {
      ...meta.args.derived,
      chanceBonuses: [{ label: "Stan bitewny", amount: 5, combat: true }],
      notCounted: [
        {
          source: "Ulepszony stan bitewny",
          note: "Tylko gdy cel stoi w zasięgu ataku. Prowadzący ocenia.",
        },
      ],
    },
  },
};
export const CombatChanceBattle: Story = {
  args: { ...CombatChance.args, variant: "battle" },
};

const DAR_NAARU = "ability:draenei_draenei_z_exodaru:dar_naaru";
const darNaaruArgs = {
  usable: true,
  variant: "battle" as const,
  ability: resolveAbility({ abilityId: DAR_NAARU, bought: true }),
  derived: {
    legacy: false,
    chanceBonuses: [],
    modifications: [],
    stats: [{ field: "castTime", label: "Czas rzucania", value: "darmowe" }],
    mechanics: { cost: [], castTime: { free: true } },
  },
} satisfies Partial<AbilityCardProps>;

/** Limited to 3 uses a day: the button counts them ("Użyj · 1/3 dziś"). */
export const UsesPerDay: Story = {
  args: darNaaruArgs,
  decorators: [
    (Story) => (
      <WithBattle
        battle={{
          active: [],
          counters: { [`${DAR_NAARU}#uses`]: 1 },
          turn: [],
          fired: {},
        }}
      >
        <Story />
      </WithBattle>
    ),
    staged({ fight: null, values: POOLS }),
  ],
};
/** All 3 used today: muted with the reason in the tooltip, still usable. */
export const UsesSpent: Story = {
  args: darNaaruArgs,
  decorators: [
    (Story) => (
      <WithBattle
        battle={{
          active: [],
          counters: { [`${DAR_NAARU}#uses`]: 3 },
          turn: [],
          fired: {},
        }}
      >
        <Story />
      </WithBattle>
    ),
    staged({ fight: null, values: POOLS }),
  ],
};

const WIEKSZA_PARADA = "ability:walka:wieksza_parada";
/** A passive with a manual trigger: "Udana Parada" is a button the player presses when the parry succeeds. */
export const ManualTrigger: Story = {
  args: {
    usable: true,
    variant: "battle",
    ability: resolveAbility({ abilityId: WIEKSZA_PARADA, bought: true }),
    derived: {
      legacy: false,
      chanceBonuses: [],
      modifications: [],
      stats: [],
    },
  },
  decorators: [
    (Story) => (
      <WithBattle battle={{ active: [], counters: {}, turn: [], fired: {} }}>
        <Story />
      </WithBattle>
    ),
    staged({ fight: null, values: POOLS }),
  ],
};

/** Another owned entry changes this ability in a way no grant op expresses: "Zmienia: …" beside the chance. */
export const ChangedByAnother: Story = {
  args: {
    derived: {
      ...meta.args.derived,
      notCounted: [
        {
          source: "Zmienia: Mistrz Parady",
          note: "— kość obrażeń rośnie do d8",
        },
      ],
    },
  },
};
