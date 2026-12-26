import { useCharacterStore } from "@/store/characterStore";
import { seedMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { GmBonusDialog } from "./GmBonusDialog";

const meta = {
  title: "App shell/Sidebar/GmBonusDialog",
  component: GmBonusDialog,
  beforeEach: seedMockCharacter,
  args: { onClose: () => {} },
} satisfies Meta<typeof GmBonusDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A warrior with Triumf and two resources of their own. */
export const OwnResources: Story = {
  beforeEach: () => {
    seedMockCharacter();
    const { character } = useCharacterStore.getState();
    useCharacterStore.setState({
      character: {
        ...character,
        resources: {
          ...character.resources,
          custom: [
            {
              id: "a",
              icon: "flame",
              color: "rose",
              name: "Determinacja",
              startsEmpty: true,
              current: 5,
              max: 7,
            },
            {
              id: "b",
              icon: "leaf",
              color: "teal",
              name: "Totemy",
              current: 1,
              max: 3,
            },
          ],
        },
      },
    });
  },
};
