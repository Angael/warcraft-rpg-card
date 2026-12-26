import { useCharacterStore } from "@/store/characterStore";
import {
  createAbilityPoolCharacter,
  createMockCharacter,
} from "@/storybook/mockCharacter";
import type { Character } from "@/types/character";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";
import { userEvent, within } from "storybook/test";
import { AbilityEditorModal } from "./AbilityEditorModal";

/** Puts a character in the store for the modal to read. */
function MockCharacter({
  create,
  children,
}: { create: () => Character; children: ReactNode }) {
  useLayoutEffect(() => {
    const previous = useCharacterStore.getState().character;
    useCharacterStore.setState({ character: create() });
    return () => {
      useCharacterStore.setState({ character: previous });
    };
  }, [create]);
  return <>{children}</>;
}

const meta = {
  title: "Sheet/Abilities/AbilityEditorModal",
  component: AbilityEditorModal,
  args: { opened: true, editingIndex: null, onClose: () => {} },
  decorators: [
    (Story, { parameters }) => (
      <MockCharacter create={parameters.character ?? createMockCharacter}>
        <Story />
      </MockCharacter>
    ),
  ],
} satisfies Meta<typeof AbilityEditorModal>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Bought abilities marked in the list, the first one open beside it. */
export const Default: Story = {};
/** A pool for active abilities: in the header and at the prices; warning signs on unmet requirements. */
export const AbilityPool: Story = {
  parameters: { character: createAbilityPoolCharacter },
};

export const AllBooks: Story = {
  play: async () => {
    await userEvent.click(
      within(document.body).getByRole("switch", {
        name: "Wszystkie księgi i kręgi",
      }),
    );
  },
};
