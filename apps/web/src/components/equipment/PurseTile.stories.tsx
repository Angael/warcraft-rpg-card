import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { PurseTile } from "./PurseTile";

const meta = {
  title: "Sheet/Equipment/Purse",
  component: PurseTile,
  loaders: [loadDalinar],
  decorators: [withCharacter],
} satisfies Meta<typeof PurseTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dalinar: Story = {};
