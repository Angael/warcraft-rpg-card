import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArmorTile } from "./ArmorTile";

const meta = {
  title: "Sheet/Equipment/Armor",
  component: ArmorTile,
  loaders: [loadDalinar],
  decorators: [withCharacter],
} satisfies Meta<typeof ArmorTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dalinar: Story = {};
