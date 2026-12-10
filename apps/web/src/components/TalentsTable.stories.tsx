import { useCharacterStore } from "@/store/characterStore";
import { seedMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { TalentsTable } from "./TalentsTable";

const meta = {
  title: "Sheet/Class/TalentsTable",
  component: TalentsTable,
  beforeEach: seedMockCharacter,
} satisfies Meta<typeof TalentsTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Warrior: Story = {};

export const Mentalista: Story = {
  beforeEach: () => {
    seedMockCharacter();
    const { character } = useCharacterStore.getState();
    useCharacterStore.setState({
      character: {
        ...character,
        classId: "class:kaplan",
        pathId: "classPath:kaplan:mentalista",
        experience: { ...character.experience, level: 10 },
        talentIds: ["pathOption:kaplan:mentalista:1:naginanie_woli"],
      },
    });
  },
};
