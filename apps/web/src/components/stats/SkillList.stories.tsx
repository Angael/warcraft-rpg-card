import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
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
