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

export const Relics: Story = {
  loaders: [
    async () => {
      const { character } = await loadDalinar();
      character.weapons = [
        {
          name: "Kosa Eluny",
          type: "melee",
          count: 1,
          hitModifier: 0,
          weight: 1,
          damage: "1d10+1/10 STR",
          notes:
            "+4 do wszystkich statystyk\nMagiczna Kosa (pasywne) – dodatkowe obrażenia 1/10 SPT.\nWezwanie Watahy – szansa UM-15.",
        },
        {
          name: "Kusza Cichego Zabójcy",
          type: "ranged",
          count: 1,
          hitModifier: 0,
          weight: 1,
          damage: "",
          notes: '+4 AGY\nEfekt: +2 do "Szybkości".',
        },
      ];
      return { character };
    },
  ],
};
