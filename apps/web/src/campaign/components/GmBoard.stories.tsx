import { createMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  type CampaignAction,
  type CampaignState,
  applyAction,
  newNpcId,
} from "@wrpg/campaign";
import { useState } from "react";
import {
  MOCK_BENCHED_NPC,
  MOCK_CHARACTER_ID,
  MOCK_CHARACTER_PARTICIPANT,
  MOCK_NPC,
} from "../mockCampaign";
import { useCreatureTemplate } from "../useCreatureTemplate";
import { GmBoard } from "./GmBoard";
import { ParticipantRow } from "./ParticipantRow";

const noop = () => {};
const character = createMockCharacter();

/** Drag by the handle, use the eye, clone, or fill in the empty row: it all really happens. */
function Board({ initial }: { initial: CampaignState }) {
  const [state, setState] = useState(initial);
  const send = (action: CampaignAction) =>
    setState((current) =>
      applyAction(current, action, () => crypto.randomUUID()),
    );
  const { template, fill } = useCreatureTemplate(state, send);
  return (
    <GmBoard
      template={template}
      table={state.participants}
      bench={state.bench}
      inCombat={state.combat !== null}
      nameOf={(participant) => participant.name ?? "Grommash"}
      onPlace={(participantId, to, beforeId) =>
        send({ type: "place", participantId, to, beforeId })
      }
      renderRow={(participant, row) => (
        <ParticipantRow
          key={participant.id}
          {...row}
          participant={participant}
          name={
            participant.kind === "character"
              ? "Grommash"
              : (participant.name ?? "")
          }
          character={participant.kind === "character" ? character : undefined}
          isGm
          combat={state.combat !== null}
          isActive={state.combat?.activeId === participant.id}
          onSend={row.isTemplate ? fill : send}
          onClone={() =>
            send({
              type: "cloneNpc",
              participantId: participant.id,
              id: newNpcId(),
            })
          }
          onEditResources={noop}
          onAddStatus={noop}
          onEditStatus={noop}
          onRemove={() =>
            send({ type: "removeNpc", participantId: participant.id })
          }
        />
      )}
    />
  );
}

const fight: CampaignState = {
  combat: { round: 2, activeId: MOCK_CHARACTER_ID },
  participants: [
    MOCK_CHARACTER_PARTICIPANT,
    MOCK_NPC,
    { ...MOCK_NPC, id: "npc:3", name: "Ogr szaman", initiative: 8 },
  ],
  bench: [
    MOCK_BENCHED_NPC,
    {
      ...MOCK_NPC,
      id: "npc:4",
      name: "Wilk",
      initiative: 10,
      statuses: MOCK_CHARACTER_PARTICIPANT.statuses,
    },
  ],
};

const meta = {
  title: "Composites/Campaign/GmBoard",
  component: Board,
  args: { initial: fight },
} satisfies Meta<typeof Board>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Fight: Story = {};
export const EmptyBench: Story = {
  args: { initial: { ...fight, combat: null, bench: [] } },
};
export const EmptyTable: Story = {
  args: { initial: { ...fight, combat: null, participants: [] } },
};
