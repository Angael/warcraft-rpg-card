import { useCharacterStore } from "@/store/characterStore";
import { createMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ClassTab } from "./ClassTab";

const seed = (pathId: string, level: number) => () => {
  const character = createMockCharacter();
  useCharacterStore.setState({
    character: {
      ...character,
      pathId,
      classPathId: pathId,
      experience: { ...character.experience, level },
    },
  });
};

const meta = {
  title: "Composites/ClassTab",
  component: ClassTab,
  beforeEach: seed("classPath:wojownik:gladiator", 5),
} satisfies Meta<typeof ClassTab>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Level 5 Gladiator: open path picks and the first talent level. */
export const PendingPicks: Story = {};
export const WithoutPath: Story = { beforeEach: seed("", 1) };
