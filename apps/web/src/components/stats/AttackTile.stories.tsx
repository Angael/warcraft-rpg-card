import { createGear } from "@/domain/character/gear";
import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AttackTile } from "./AttackTile";
const meta = {
  title: "Sheet/Battle/Attack",
  component: AttackTile,
  loaders: [loadDalinar],
  decorators: [withCharacter],
} satisfies Meta<typeof AttackTile>;
export default meta;
export const CriticalBonus: StoryObj<typeof meta> = {
  loaders: [
    async () => {
      const { character } = await loadDalinar();
      character.gear = [
        createGear({
          name: "Kosa",
          notes: "+10 do szansy na trafienie krytyczne",
          enabledBonuses: [0],
        }),
      ];
      return { character };
    },
  ],
};

export const Stance: StoryObj<typeof meta> = {
  loaders: [
    async () => {
      const { character } = await loadDalinar();
      return {
        character: {
          ...character,
          activeStanceId: "ability:orez:stan_bitewny",
        },
      };
    },
  ],
};
