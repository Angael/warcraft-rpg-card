import { createGear } from "@/domain/character/gear";
import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { WeaponsTile } from "./WeaponsTile";

const meta = {
  title: "Sheet/Battle/Weapons",
  component: WeaponsTile,
  loaders: [loadDalinar],
  decorators: [withCharacter],
} satisfies Meta<typeof WeaponsTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dalinar: Story = {};

export const Relics: Story = {
  loaders: [
    async () => {
      const { character } = await loadDalinar();
      character.gear = [
        createGear({
          name: "Kosa Eluny",
          weight: 1,
          damage: "1d10+1/10 STR",
          notes:
            "+4 do wszystkich statystyk\nMagiczna Kosa (pasywne) – dodatkowe obrażenia 1/10 SPT.\nWezwanie Watahy – szansa UM-15.",
          enabledBonuses: [0],
        }),
        createGear({
          name: "Kusza Cichego Zabójcy",
          weight: 1,
          notes: '+4 AGY\nEfekt: +2 do "Szybkości".',
        }),
      ];
      return { character };
    },
  ],
};
