import { useCharacterStore } from "@/store/characterStore";
import { createDefaultCharacter } from "@/types/character";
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
      classId: "class:lotr",
      pathId: "classPath:lotr:truciciel",
    };
    // Circle III comes from the engine (#35): pick "Prawdziwy Alchemik" (level 13).
    const picked = unlocked
      ? {
          ...base,
          experience: { ...base.experience, level: 13 },
          pathOptionIds: ["pathOption:lotr:truciciel:13:prawdziwy_alchemik"],
        }
      : base;
    const character = unlocked
      ? {
          ...picked,
          alchemy: {
            ...picked.alchemy,
            knownRecipeIds: ["recipe:wieksza_mikstura_leczenia"],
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
  title: "Sheet/Alchemy/AlchemyTab",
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
