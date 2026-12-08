/**
 * Why: shows store-connected sheet components with a real character (Dalinar, a migrated v1 save: grants, bought
 * ranks, armour, weapons) in stories, and puts the previous store state back afterwards.
 * Use in: stories only, via `loaders: [loadDalinar]` + `decorators: [withCharacter]`.
 */
import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import { useCharacterStore } from "@/store/characterStore";
import { type Character, createDefaultCharacter } from "@/types/character";
import type { Decorator } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";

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

export const loadDalinar = async () => ({
  character:
    (await parseStoredCharacterAsync(dalinar)) ?? createDefaultCharacter(),
});

export const withCharacter: Decorator = (Story, { loaded }) => (
  <CharacterFixture character={loaded.character}>
    <Story />
  </CharacterFixture>
);
