import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { EquipmentBonus } from "./EquipmentBonus";
const meta = {
  title: "Sheet/Equipment/EquipmentBonus",
  component: EquipmentBonus,
  loaders: [
    async () => {
      const { character } = await loadDalinar();
      character.equipment.inventoryNotes = "+4 do wszystkich cech";
      return { character };
    },
  ],
  decorators: [withCharacter],
  args: {
    bonus: {
      kind: "bonus",
      token: "all",
      amount: 4,
      label: "Wszystkie cechy",
      start: 0,
      end: 21,
    },
  },
} satisfies Meta<typeof EquipmentBonus>;
export default meta;
export const AllStats: StoryObj<typeof meta> = {};
