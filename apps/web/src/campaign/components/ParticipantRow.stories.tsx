import { createMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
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
    ownerName: "Ala",
    character: createMockCharacter(),
    isGm: false,
    combat: true,
    isActive: false,
    onSend: noop,
    onOpen: noop,
    onAddStatus: noop,
    onEditStatus: noop,
    onRemove: noop,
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

export const SeenByPlayer: Story = {};
export const OwnTurn: Story = { args: { isMine: true, isActive: true } };
export const SeenByGm: Story = { args: { isGm: true, isActive: true } };
export const Npc: Story = {
  args: {
    participant: MOCK_NPC,
    name: "Ogr strażnik",
    character: undefined,
    onOpen: undefined,
    isGm: true,
  },
};
export const OutOfCombat: Story = {
  args: {
    isGm: true,
    participant: {
      ...MOCK_CHARACTER_PARTICIPANT,
      inCombat: false,
      statuses: [],
      ended: [],
    },
  },
};

export const Benched: Story = {
  args: {
    ...Npc.args,
    participant: MOCK_BENCHED_NPC,
    name: MOCK_BENCHED_NPC.name,
    isBenched: true,
  },
};
