import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import { parseStoredCharacter } from "@/domain/character/persistence";
import { useCharacterStore } from "@/store/characterStore";
import { type Character, createDefaultCharacter } from "@/types/character";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";
import { SkillsTable } from "./SkillsTable";

function CharacterFixture({
  make,
  children,
}: {
  make: () => Character;
  children: ReactNode;
}) {
  useLayoutEffect(() => {
    const previous = useCharacterStore.getState().character;
    useCharacterStore.setState({ character: make() });
    return () => {
      useCharacterStore.setState({ character: previous });
    };
  }, [make]);
  return children;
}

const withCharacter = (make: () => Character) => (Story: () => ReactNode) => (
  <CharacterFixture make={make}>
    <Story />
  </CharacterFixture>
);

const meta = {
  title: "Composites/Skills Table",
  component: SkillsTable,
} satisfies Meta<typeof SkillsTable>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A real v1 save (Dalinar): grants, bought levels and chance bonuses. */
export const Dalinar: Story = {
  decorators: [
    withCharacter(
      () => parseStoredCharacter(dalinar) ?? createDefaultCharacter(),
    ),
  ],
};
