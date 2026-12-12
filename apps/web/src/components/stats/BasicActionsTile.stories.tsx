import { MOCK_CHARACTER_PARTICIPANT } from "@/campaign/mockCampaign";
import { AbilityUseStage } from "@/components/abilities/useAbilityUse";
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import { UiTile } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactElement, type ReactNode, useLayoutEffect } from "react";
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

const STANCE = "ability:orez:stan_bitewny";
const weapon = (name: string, type: "melee" | "ranged" | "other") => ({
  name,
  type,
  damage: "1d8",
  hitModifier: 0,
  count: 1,
  weight: 2,
  notes: "",
});

/** Puts the stance (on) and two melee weapons on the store's character for the rows to read. */
function InStance({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    const previous = useCharacterStore.getState().character;
    const character: Character = {
      ...previous,
      isCreated: true,
      weapons: [
        weapon("Miecz dwuręczny", "melee"),
        weapon("Topór jednoręczny", "melee"),
        weapon("Łuk krótki", "ranged"),
      ],
      abilities: {
        ...previous.abilities,
        abilities: [{ abilityId: STANCE, bought: true }],
      },
      battle: { ...previous.battle, active: [{ entryId: STANCE }] },
    };
    useCharacterStore.setState({ character });
    return () => {
      useCharacterStore.setState({ character: previous });
    };
  }, []);
  return <>{children}</>;
}

/** Stan bitewny is on: the attack chance is blue (+5, named in its tooltip), the shot stays orange. Two melee
 *  weapons: the attack row offers the pick. */
export const StanceWithWeapons: Story = {
  decorators: [
    (Story) => (
      <InStance>
        <Story />
      </InStance>
    ),
    (Story) => (
      <AbilityUseStage.Provider value={{ fight: null, values: POOLS }}>
        <Story />
      </AbilityUseStage.Provider>
    ),
  ],
};
export const StanceWithWeaponsNarrow: Story = {
  ...StanceWithWeapons,
  parameters: { width: 380 },
};
