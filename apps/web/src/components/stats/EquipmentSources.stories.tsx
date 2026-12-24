import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { EquipmentSources } from "./EquipmentSources";
const meta = {
  title: "Sheet/Stats/EquipmentSources",
  component: EquipmentSources,
  loaders: [loadDalinar],
  decorators: [withCharacter],
  args: { stat: "STA" },
} satisfies Meta<typeof EquipmentSources>;
export default meta;
export const FromWeapons: StoryObj<typeof meta> = {};
