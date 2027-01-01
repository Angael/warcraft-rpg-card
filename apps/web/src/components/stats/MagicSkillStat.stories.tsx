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

/** Click to see how the number adds up with equipment sources. */
export const Default: Story = {};

/** In a narrow tile: one line, "UM" in the display face. */
export const NarrowTile: Story = {
  decorators: [
    (Story) => (
      <div style={{ width: 360, container: "tile / inline-size" }}>
        <Story />
      </div>
    ),
  ],
};
