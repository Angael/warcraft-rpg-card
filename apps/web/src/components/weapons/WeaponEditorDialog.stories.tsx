import type { Meta, StoryObj } from "@storybook/react-vite";
import { WeaponEditorDialog } from "./WeaponEditorDialog";
const meta = {
  title: "Sheet/Equipment/WeaponEditorDialog",
  component: WeaponEditorDialog,
  args: {
    weapon: {
      name: "Kosa Eluny",
      type: "melee",
      damage: "1d10+1/10 STR",
      hitModifier: 0,
      count: 1,
      weight: 1,
      notes: "+4 do wszystkich statystyk\nSzansa UM-15.",
    },
    onSave: () => {},
    onClose: () => {},
  },
} satisfies Meta<typeof WeaponEditorDialog>;
export default meta;
export const Relic: StoryObj<typeof meta> = {};
