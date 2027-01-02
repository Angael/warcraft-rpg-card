import type { Meta, StoryObj } from "@storybook/react-vite";
import { type CampaignState, applyAction } from "@wrpg/campaign";
import { useState } from "react";
import { MOCK_CHARACTER_ID, mockCampaign } from "../mockCampaign";
import { FightBar } from "./FightBar";
import { SessionButton } from "./SessionButton";

const view = mockCampaign(MOCK_CHARACTER_ID, "gm");

/** On its bar. Start the session or a fight: it all really happens. */
function Evening({ sessionAt }: { sessionAt?: number }) {
  const [state, setState] = useState<CampaignState>({
    ...view.state,
    combat: null,
    sessionAt,
  });
  const send = async (action: Parameters<typeof applyAction>[1]) => {
    setState((now) => applyAction(now, action, () => crypto.randomUUID()));
    return true;
  };
  return (
    <FightBar
      view={{ ...view, state }}
      characters={{}}
      onSend={send}
      tools={
        <SessionButton
          state={state}
          onStart={() =>
            send({
              type: "timePassed",
              minutes: 0,
              newDay: false,
              newSession: true,
              at: Date.now(),
            })
          }
        />
      }
    />
  );
}

const meta = {
  title: "Composites/Campaign/SessionButton",
  component: Evening,
} satisfies Meta<typeof Evening>;
export default meta;
type Story = StoryObj<typeof meta>;

export const NewEvening: Story = {};
/** The session goes on: no button. */
export const DuringSession: Story = { args: { sessionAt: Date.now() } };
