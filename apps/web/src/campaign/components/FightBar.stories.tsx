import { createMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type CampaignState, applyAction } from "@wrpg/campaign";
import { useState } from "react";
import { MOCK_CHARACTER_ID, MOCK_NPC, mockCampaign } from "../mockCampaign";
import { FightBar } from "./FightBar";

const characters = {
  [MOCK_CHARACTER_ID]: { savedAt: "", character: createMockCharacter() },
};
const view = mockCampaign(MOCK_CHARACTER_ID, "gm");
const crowd: CampaignState = {
  ...view.state,
  participants: [
    ...view.state.participants,
    { ...MOCK_NPC, id: "npc:5", kind: "ally", name: "Jaina", initiative: 11 },
    { ...MOCK_NPC, id: "npc:6", kind: "npc", name: "Kupiec", initiative: 9 },
    { ...MOCK_NPC, id: "npc:7", name: "Ogr szaman", initiative: null },
  ],
};

/** Start it, pass the turns, end it: it all really happens. */
function Bar({ state: initial = crowd, isPlayer = false }) {
  const [state, setState] = useState(initial);
  return (
    <FightBar
      view={{
        ...view,
        role: isPlayer ? "player" : "gm",
        characters: view.characters.map((one) => ({
          ...one,
          isMine: isPlayer,
        })),
        state,
      }}
      characters={characters}
      onSend={async (action) => {
        setState((now) => applyAction(now, action, () => crypto.randomUUID()));
        return true;
      }}
    />
  );
}

const meta = {
  title: "Composites/Campaign/FightBar",
  component: Bar,
} satisfies Meta<typeof Bar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Fight: Story = {};
export const Peace: Story = {
  args: { state: { ...crowd, combat: null } },
};
export const Rolls: Story = {
  args: { state: { ...crowd, combat: null, rolling: true } },
};
export const EmptyTable: Story = {
  args: { state: { ...crowd, combat: null, participants: [] } },
};
/** The button is there only on the player's own turn. */
export const Player: Story = { args: { isPlayer: true } };
