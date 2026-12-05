import {
  applyPathDecisionSelection,
  buildPathDecisionId,
  getPathDecisionForLevel,
} from "@/lib/classPathDecisions";
import { useCharacterStore } from "@/store/characterStore";
import { createDefaultCharacter } from "@/types/character";
import { CLASS_ID, CLASS_PATH_ID } from "@/types/enums";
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
    const base = {
      ...createDefaultCharacter(),
      classId: CLASS_ID.lotr,
      pathId: CLASS_PATH_ID.lotr_truciciel,
    };
    // Circle III comes from the engine (#35): pick "Prawdziwy Alchemik" (level 13).
    const picked = unlocked
      ? applyPathDecisionSelection(
          {
            ...base,
            experience: { ...base.experience, level: 13 },
          },
          {
            decisionId: buildPathDecisionId(CLASS_PATH_ID.lotr_truciciel, 13),
            classId: CLASS_ID.lotr,
            pathId: CLASS_PATH_ID.lotr_truciciel,
            level: 13,
            chooseCount: 1,
            options:
              getPathDecisionForLevel(
                CLASS_ID.lotr,
                CLASS_PATH_ID.lotr_truciciel,
                13,
              )?.options ?? [],
          },
          ["truciciel-prawdziwy-alchemik"],
        )
      : base;
    const character = unlocked
      ? {
          ...picked,
          alchemy: {
            ...picked.alchemy,
            knownRecipeIds: ["recipe:3:wieksza_mikstura_leczenia"],
          },
        }
      : picked;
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
