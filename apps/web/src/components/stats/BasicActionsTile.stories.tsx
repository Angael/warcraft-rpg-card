import { MOCK_CHARACTER_PARTICIPANT } from "@/campaign/mockCampaign";
import { AbilityUseStage } from "@/components/abilities/useAbilityUse";
import { UiTile } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactElement } from "react";
import { BasicActions } from "./BasicActionsTile";

const POOLS = {
  energy: 12,
  stamina: 2,
  health: 30,
  preparation: 1,
  other: 0,
  otherName: "",
};

const meta = {
  title: "Sheet/Battle/BasicActions",
  component: BasicActions,
  args: { distances: { movement: 5, charge: 7, run: 11 } },
  decorators: [
    (Story, { parameters }) => (
      <div style={{ maxWidth: parameters.width ?? 640 }}>
        <UiTile title="Akcje podstawowe" collapsible={false}>
          <Story />
        </UiTile>
      </div>
    ),
  ],
} satisfies Meta<typeof BasicActions>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Outside a fight: only Kondycja is paid. With 2 Kondycji left, nothing is muted. */
export const OutsideFight: Story = {
  decorators: [
    (Story) => (
      <AbilityUseStage.Provider value={{ fight: null, values: POOLS }}>
        <Story />
      </AbilityUseStage.Provider>
    ),
  ],
};
const halfTurnSpent = (Story: () => ReactElement) => (
  <AbilityUseStage.Provider
    value={{
      fight: {
        me: { ...MOCK_CHARACTER_PARTICIPANT, turnSpent: 0.5 },
        isMine: true,
        send: async () => true,
      },
      values: { ...POOLS, stamina: 1 },
    }}
  >
    <Story />
  </AbilityUseStage.Provider>
);

/** Own turn with 0,5 tury spent and 1 Kondycja: the 1-turn actions and Skok are muted, Ruch is not. */
export const HalfTurnSpent: Story = { decorators: [halfTurnSpent] };
/** Narrow tile (phone, or the battle column): the facts go under the name. */
export const Narrow: Story = {
  decorators: [halfTurnSpent],
  parameters: { width: 380 },
};
