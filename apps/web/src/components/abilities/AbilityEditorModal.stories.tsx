import { useCharacterStore } from "@/store/characterStore";
import { createMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";
import { AbilityEditorModal } from "./AbilityEditorModal";

/** Puts a level-5 warrior in the store for the modal to read. */
function MockCharacter({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    const previous = useCharacterStore.getState().character;
    useCharacterStore.setState({ character: createMockCharacter() });
    return () => {
      useCharacterStore.setState({ character: previous });
    };
  }, []);
  return <>{children}</>;
}

const meta = {
  title: "Overlays/AbilityEditorModal",
  component: AbilityEditorModal,
  args: { opened: true, editingIndex: null, onClose: () => {} },
  decorators: [
    (Story) => (
      <MockCharacter>
        <Story />
      </MockCharacter>
    ),
  ],
} satisfies Meta<typeof AbilityEditorModal>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Bought abilities marked in the list, the first one open beside it. */
export const Default: Story = {};
