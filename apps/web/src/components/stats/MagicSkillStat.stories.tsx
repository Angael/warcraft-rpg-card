import { seedMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MagicSkillStat } from "./MagicSkillStat";

const meta = {
  title: "Sheet/Abilities/MagicSkillStat",
  component: MagicSkillStat,
  beforeEach: seedMockCharacter,
  parameters: { layout: "padded" },
} satisfies Meta<typeof MagicSkillStat>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Click to see how the number adds up and to set the equipment bonus. */
export const Default: Story = {};
