import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Character } from "@/types/character";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SkillList } from "./SkillList";

const meta = {
  title: "Sheet/Stats/Skill List",
  component: SkillList,
  loaders: [loadDalinar],
  decorators: [withCharacter],
  args: { category: "basic" },
} satisfies Meta<typeof SkillList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dalinar: Story = {};
export const Battle: Story = { args: { category: "battle" } };
export const Advanced: Story = { args: { category: "advanced" } };

const STANCE = "ability:orez:stan_bitewny";

/** Stan bitewny on: Parada, Unik, Koncentracja and Wytrzymałość in the info tone (+5 in the skill's breakdown). */
export const BattleInStance: Story = {
  args: { category: "battle" },
  loaders: [
    async () => {
      const { character } = await loadDalinar();
      const withStance: Character = {
        ...character,
        abilities: {
          ...character.abilities,
          abilities: [
            ...character.abilities.abilities,
            { abilityId: STANCE, bought: true },
          ],
        },
        battle: { ...character.battle, active: [{ entryId: STANCE }] },
      };
      return { character: withStance };
    },
  ],
};
