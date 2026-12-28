import { useCharacterStore } from "@/store/characterStore";
import { createMockCharacter } from "@/storybook/mockCharacter";
import type { ClassId } from "@/types/enums";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ClassTab } from "./ClassTab";

const seed =
  (pathId: string, level: number, classId: ClassId = "class:wojownik") =>
  () => {
    const character = createMockCharacter();
    useCharacterStore.setState({
      character: {
        ...character,
        classId,
        pathId,
        classPathId: pathId,
        experience: { ...character.experience, level },
      },
    });
  };

const meta = {
  title: "Sheet/Class/ClassTab",
  component: ClassTab,
  beforeEach: seed("classPath:wojownik:gladiator", 5),
} satisfies Meta<typeof ClassTab>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Level 5 Gladiator: open path picks and the first talent level. */
export const PendingPicks: Story = {};
export const WithoutPath: Story = { beforeEach: seed("", 1) };

export const AutomaticExtraTalent: Story = {
  beforeEach: seed(
    "classPath:czarnoksieznik:lowca_demonow",
    12,
    "class:czarnoksieznik",
  ),
};

export const AnimalForms: Story = {
  beforeEach: () => {
    seed("classPath:druid:nauki_cenariusa", 3, "class:druid")();
    useCharacterStore.setState(({ character }) => ({
      character: {
        ...character,
        pathOptionIds: ["pathOption:druid:nauki_cenariusa:1:druid_pazura"],
      },
    }));
  },
};
