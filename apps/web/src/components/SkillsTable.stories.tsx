import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import { useCharacterStore } from "@/store/characterStore";
import { type Character, createDefaultCharacter } from "@/types/character";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";
import { SkillsTable } from "./SkillsTable";

function CharacterFixture({
  character,
  children,
}: {
  character: Character;
  children: ReactNode;
}) {
  useLayoutEffect(() => {
    const previous = useCharacterStore.getState().character;
    useCharacterStore.setState({ character });
    return () => {
      useCharacterStore.setState({ character: previous });
    };
  }, [character]);
  return children;
}

const meta = {
  title: "Composites/Skills Table",
  component: SkillsTable,
} satisfies Meta<typeof SkillsTable>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A real v1 save (Dalinar): grants, bought levels and chance bonuses. */
export const Dalinar: Story = {
  loaders: [
    async () => ({
      character:
        (await parseStoredCharacterAsync(dalinar)) ?? createDefaultCharacter(),
    }),
  ],
  decorators: [
    (Story, { loaded }) => (
      <CharacterFixture character={loaded.character}>
        <Story />
      </CharacterFixture>
    ),
  ],
};
