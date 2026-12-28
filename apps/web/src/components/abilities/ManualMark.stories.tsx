import type { Meta, StoryObj } from "@storybook/react-vite";
import { ManualMark } from "./ManualMark";

const meta = {
  title: "Sheet/Abilities/ManualMark",
  component: ManualMark,
  args: { entryId: "ability:zakazana_ksiega_nekromancji:udreczone_fragmenty" },
} satisfies Meta<typeof ManualMark>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Whole: Story = {};
/** The app counts the rest of the entry. */
export const Part: Story = { args: { entryId: "ability:cien:forma_cienia" } };
export const Armor: Story = {
  args: {
    entryId: "pathOption:wojownik:piesniarz_bitewny:17:godna_prezencja",
    missingGear: "armorKind",
  },
};
