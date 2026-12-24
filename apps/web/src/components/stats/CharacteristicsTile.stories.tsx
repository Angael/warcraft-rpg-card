import { createGear } from "@/domain/character/gear";
import { refreshDerivedFields } from "@/domain/save/saveV2";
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
export const Equipment: Story = {
  loaders: [
    async () => {
      const { character } = await loadDalinar();
      character.gear = [
        createGear({
          name: "Amulet Wilka",
          notes: "+5 SPT",
          enabledBonuses: [0],
        }),
        createGear({ name: "Broszka", notes: "+2 SPT", enabledBonuses: [0] }),
      ];
      return { character: refreshDerivedFields(character) };
    },
  ],
};
