import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { WeaponsTile } from "./WeaponsTile";

const meta = {
  title: "Sheet/Equipment/Weapons",
  component: WeaponsTile,
  loaders: [loadDalinar],
  decorators: [withCharacter],
} satisfies Meta<typeof WeaponsTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dalinar: Story = {};
/** Battle tab: nothing to edit in a fight. */
export const ReadOnly: Story = { args: { readOnly: true } };
