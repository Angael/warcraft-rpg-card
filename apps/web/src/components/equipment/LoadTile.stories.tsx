import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { LoadTile } from "./LoadTile";

const meta = {
  title: "Sheet/Equipment/Load",
  component: LoadTile,
  loaders: [loadDalinar],
  decorators: [withCharacter],
} satisfies Meta<typeof LoadTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dalinar: Story = {};
