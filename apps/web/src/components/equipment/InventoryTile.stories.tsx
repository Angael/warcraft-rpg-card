import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { InventoryTile } from "./InventoryTile";

const meta = {
  title: "Sheet/Equipment/Inventory",
  component: InventoryTile,
  loaders: [loadDalinar],
  decorators: [withCharacter],
} satisfies Meta<typeof InventoryTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dalinar: Story = {};

export const Accessories: Story = {
  loaders: [
    async () => {
      const { character } = await loadDalinar();
      character.equipment.inventoryNotes =
        "Amulet Wilka +5 SPT\nW zasięgu 15 j.\nBroszka +2 INT, 2 SPT";
      return { character };
    },
  ],
};
