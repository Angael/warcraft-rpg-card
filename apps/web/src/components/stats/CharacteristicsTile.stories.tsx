import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CharacteristicsTile } from "./CharacteristicsTile";

const meta = {
  title: "Sheet/Stats/Characteristics",
  component: CharacteristicsTile,
  loaders: [loadDalinar],
  decorators: [withCharacter],
} satisfies Meta<typeof CharacteristicsTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dalinar: Story = {};
export const Narrow: Story = {
  render: (args) => (
    <div style={{ maxWidth: 360 }}>
      <CharacteristicsTile {...args} />
    </div>
  ),
};
