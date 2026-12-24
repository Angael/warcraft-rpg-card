import { FIELD_EXPERIENCE_ID } from "@/domain/alchemy/handbookAlchemy";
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

const spend = (points: number) => () => {
  seedMockCharacter();
  const store = useCharacterStore.getState();
  store.addAbility({ abilityId: FIELD_EXPERIENCE_ID, bought: true });
  store.setAlchemyHerbalismPrepSpentTotal(points);
};

/** One point before the second quest: +1 shows the unlocking. */
export const AboutToUnlock: Story = { beforeEach: spend(19) };
export const Start: Story = { beforeEach: spend(0) };
/** 80 points, but the last quest also asks for level 15. */
export const WaitsForLevel: Story = { beforeEach: spend(80) };
/** Without „Doświadczenie Polowe” the points count, the quests do not. */
export const WithoutTheQuests: Story = {
  beforeEach: () => {
    seedMockCharacter();
    useCharacterStore.getState().setAlchemyHerbalismPrepSpentTotal(15);
  },
};
