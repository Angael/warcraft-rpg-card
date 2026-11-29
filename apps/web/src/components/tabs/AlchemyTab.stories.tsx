import { useCharacterStore } from "@/store/characterStore";
import { createDefaultCharacter } from "@/types/character";
import { ABILITY_SCHOOL_ID, CLASS_ID, CLASS_PATH_ID } from "@/types/enums";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";
import { AlchemyTab } from "./AlchemyTab";

function TrucicielFixture({
  children,
  unlocked,
}: {
  children: ReactNode;
  unlocked: boolean;
}) {
  useLayoutEffect(() => {
    const previous = useCharacterStore.getState().character;
    const character = createDefaultCharacter();
    character.classId = CLASS_ID.lotr;
    character.pathId = CLASS_PATH_ID.lotr_truciciel;
    if (unlocked) {
      character.abilities.unlockedClassAbilityCircles = {
        [ABILITY_SCHOOL_ID.prawa_mikstur]: 3,
      };
      character.grantLedger.pointsBonuses.alchemyRecipePu = { story: 3 };
      character.alchemy.knownRecipeIds = ["recipe:3:wieksza_mikstura_leczenia"];
    }
    useCharacterStore.setState({ character });
    return () => {
      useCharacterStore.setState({ character: previous });
    };
  }, [unlocked]);
  return children;
}

const meta = {
  title: "Sheet/AlchemyTab",
  component: AlchemyTab,
} satisfies Meta<typeof AlchemyTab>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LockedCircle: Story = {
  decorators: [
    (Story) => (
      <TrucicielFixture unlocked={false}>
        <Story />
      </TrucicielFixture>
    ),
  ],
};

export const RestrictedPoints: Story = {
  decorators: [
    (Story) => (
      <TrucicielFixture unlocked>
        <Story />
      </TrucicielFixture>
    ),
  ],
};
