import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ALL_ADVANCES } from "@wrpg/handbook";
import { AdvancesLine } from "./AdvancesLine";

const meta = {
  title: "Sheet/Abilities/Parts/AdvancesLine",
  component: AdvancesLine,
  loaders: [loadDalinar],
  decorators: [withCharacter],
  args: {
    derived: { gainedAt: 5, advances: 3, isBought: true },
    index: 0,
    canEdit: true,
  },
} satisfies Meta<typeof AdvancesLine>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Bought: Story = {};
/** Bought before the app kept the level: no "Awans" works until it is picked. */
export const LevelUnknown: Story = {
  args: { derived: { isBought: true } },
};
export const ReadOnly: Story = { args: { canEdit: false } };
/** A path gave it with everything. */
export const AllAdvances: Story = {
  args: { derived: { gainedAt: ALL_ADVANCES, isBought: false } },
};
