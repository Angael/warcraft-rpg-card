import { useCharacterStore } from "@/store/characterStore";
import { seedMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { HerbalismProgress } from "./HerbalismProgress";

const meta = {
  title: "Sheet/Alchemy/HerbalismProgress",
  component: HerbalismProgress,
  parameters: { layout: "padded" },
} satisfies Meta<typeof HerbalismProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 15 points: the first quest reached, half way to the second. */
export const Started: Story = {
  beforeEach: () => {
    seedMockCharacter();
    useCharacterStore.getState().setAlchemyHerbalismPrepSpentTotal(15);
  },
};
