import {
  createCharacterFromWizardInput,
  recommendedCharacteristics,
} from "@/domain/character/creation";
import type { ClassId } from "@/types/enums";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { BookBrowser } from "./BookBrowser";

const character = (
  classId: ClassId,
  pathId: Parameters<typeof createCharacterFromWizardInput>[0]["pathId"],
) =>
  createCharacterFromWizardInput({
    characterName: "",
    raceId: "race:ludzie",
    originId: "",
    classId,
    pathId,
    baseCharacteristics: recommendedCharacteristics(classId),
    grantChoices: {},
    size: "Średni",
  });

const meta = {
  title: "Creation/Steps/BookBrowser",
  component: BookBrowser,
  args: {
    character: character("class:druid", "classPath:druid:adept_astromancji"),
  },
} satisfies Meta<typeof BookBrowser>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Druid: Story = {};
/** One book and no spells. */
export const Warrior: Story = {
  args: {
    character: character("class:wojownik", "classPath:wojownik:gladiator"),
  },
};
