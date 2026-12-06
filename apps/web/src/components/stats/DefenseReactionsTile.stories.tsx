import { useCharacterStore } from "@/store/characterStore";
import { createDefaultCharacter } from "@/types/character";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";
import { DefenseReactionsTile } from "./DefenseReactionsTile";

function VeteranFixture({ children }: { children: ReactNode }) {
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
    useCharacterStore.setState({ character });
    return () => {
      useCharacterStore.setState({ character: previous });
    };
  }, []);

  return children;
}

const meta = {
  title: "Composites/Defense Reactions",
  component: DefenseReactionsTile,
} satisfies Meta<typeof DefenseReactionsTile>;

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
