import { useCharacterStore } from "@/store/characterStore";
import { createDefaultCharacter } from "@/types/character";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";
import { DerivedStatsTile } from "./DerivedStatsTile";

const STANCE = "ability:orez:stan_bitewny";

function VeteranFixture({
  children,
  stance = false,
}: {
  children: ReactNode;
  stance?: boolean;
}) {
  useLayoutEffect(() => {
    const previous = useCharacterStore.getState().character;
    const character = createDefaultCharacter();
    character.experience.level = 8;
    character.characteristics.AGY.base = 20;
    character.characteristics.STA.base = 20;
    character.skills["skill:spostrzegawczosc"] = { rank: 3 };
    character.skills["skill:wytrzymalosc"] = { rank: 3 };
    character.skills["skill:unik"] = { rank: 2, boughtLevels: [1, 2] };
    character.skillChanceBonusesByKey["skill:unik"] = 5;
    if (stance) {
      character.isCreated = true;
      character.abilities.abilities = [{ abilityId: STANCE, bought: true }];
      character.battle = { ...character.battle, active: [{ entryId: STANCE }] };
    }
    useCharacterStore.setState({ character });
    return () => {
      useCharacterStore.setState({ character: previous });
    };
  }, [stance]);

  return children;
}

const meta = {
  title: "Sheet/Stats/Derived Stats",
  component: DerivedStatsTile,
} satisfies Meta<typeof DerivedStatsTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Veteran: Story = {
  decorators: [
    (Story) => (
      <VeteranFixture>
        <Story />
      </VeteranFixture>
    ),
  ],
};

/** Stan bitewny is on: the four reactions are in the info tone (+5, named in each formula's tooltip). */
export const VeteranInStance: Story = {
  decorators: [
    (Story) => (
      <VeteranFixture stance>
        <Story />
      </VeteranFixture>
    ),
  ],
};
