import { useCharacterStore } from "@/store/characterStore";
import { createDefaultCharacter } from "@/types/character";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";
import { DerivedStatsTile } from "./DerivedStatsTile";

const STANCE = "ability:orez:stan_bitewny";

function VeteranFixture({
  children,
  stance = false,
  grants = false,
}: {
  children: ReactNode;
  stance?: boolean;
  /** Owns abilities with derivedStat grants (Odwaga, Odporność na Magię, jumps). */
  grants?: boolean;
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
    if (grants) {
      character.isCreated = true;
      character.combatStats.resistance = 2;
      character.abilities.abilities = [
        { abilityId: "ability:dyscyplina:samodyscyplina", bought: true },
        { abilityId: "ability:dzikosc:jednosc_z_natura", bought: true },
        {
          abilityId: "ability:ksiega_magii_chaosu:demoniczny_skok",
          bought: true,
        },
      ];
    }
    useCharacterStore.setState({ character });
    return () => {
      useCharacterStore.setState({ character: previous });
    };
  }, [stance, grants]);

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

/** Grants raise Odwaga (+10), Odporność na Magię (+1 over the typed 2) and both jumps (1/15, 1/20 AGY). */
export const VeteranWithGrants: Story = {
  decorators: [
    (Story) => (
      <VeteranFixture grants>
        <Story />
      </VeteranFixture>
    ),
  ],
};
