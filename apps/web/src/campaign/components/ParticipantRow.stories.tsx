import { createMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { stateForPlayers } from "@wrpg/campaign";
import {
  MOCK_BENCHED_NPC,
  MOCK_CHARACTER_PARTICIPANT,
  MOCK_NPC,
} from "../mockCampaign";
import { ParticipantRow } from "./ParticipantRow";

const noop = () => {};

const meta = {
  title: "Composites/Campaign/ParticipantRow",
  component: ParticipantRow,
  args: {
    participant: MOCK_CHARACTER_PARTICIPANT,
    name: "Grommash Krwawy Kieł",
    character: createMockCharacter(),
    isGm: true,
    combat: true,
    isActive: false,
    onSend: noop,
    onEditResources: noop,
    onOpen: noop,
    onRemove: noop,
    onClone: noop,
  },
  // The row lays itself out by the width of its list.
  decorators: [
    (Story) => (
      <ol
        style={{
          container: "order / inline-size",
          margin: 0,
          padding: 0,
          listStyle: "none",
        }}
      >
        <Story />
      </ol>
    ),
  ],
} satisfies Meta<typeof ParticipantRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const GmCharacter: Story = {};
export const GmActive: Story = { args: { isActive: true } };
export const GmEnemy: Story = {
  args: {
    participant: MOCK_NPC,
    name: "Ogr strażnik",
    onTogglePlace: noop,
    character: undefined,
    onOpen: undefined,
  },
};
/** What a player sees of an enemy's health: a colour, no numbers. */
export const PlayerEnemy: Story = {
  args: {
    ...GmEnemy.args,
    participant: stateForPlayers({
      combat: null,
      participants: [MOCK_NPC],
      bench: [],
    }).participants[0]!,
    isGm: false,
    onTogglePlace: undefined,
  },
};
export const PlayerEnemyDown: Story = {
  args: {
    ...PlayerEnemy.args,
    participant: { ...PlayerEnemy.args!.participant!, condition: 0 },
  },
};
export const GmNpcWithoutHealth: Story = {
  args: {
    ...GmEnemy.args,
    participant: { ...MOCK_BENCHED_NPC, health: undefined },
    name: "Wartownik",
    isBenched: true,
    onTogglePlace: noop,
  },
};
export const OutOfCombat: Story = {
  args: {
    participant: {
      ...MOCK_CHARACTER_PARTICIPANT,
      inCombat: false,
      statuses: [],
      ended: [],
    },
  },
};
export const GmWithNote: Story = {
  args: {
    participant: {
      ...MOCK_CHARACTER_PARTICIPANT,
      gmNote: "Boi się ognia. Ma list od Thralla, nie wie, co w nim jest.",
    },
  },
};
export const BeforeCombat: Story = {
  args: {
    combat: false,
    participant: { ...MOCK_CHARACTER_PARTICIPANT, initiative: null },
  },
};
export const SeenByPlayer: Story = { args: { isGm: false } };
export const OwnTurn: Story = {
  args: { isGm: false, isMine: true, isActive: true },
};

const inStance = createMockCharacter();
inStance.battle = {
  ...inStance.battle,
  active: [
    { entryId: "ability:orez:stan_bitewny" },
    { entryId: "ability:cien:slowo_cienia_pustka", turnsLeft: 2 },
  ],
  counters: { "ability:cien:slowo_cienia_pustka#pustka": 1 },
};
/** The character's own effects and counters after the statuses, as the GM and the other players see them. */
export const CharacterWithEffects: Story = { args: { character: inStance } };
export const PlayerSeesEffects: Story = {
  args: { character: inStance, isGm: false },
};
