import { characteristicUse } from "@/domain/character/characteristicUse";
import {
  createCharacterFromWizardInput,
  recommendedCharacteristics,
} from "@/domain/character/creation";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import type { ClassId } from "@/types/enums";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { CharacteristicAssigner } from "./CharacteristicAssigner";

function Demo({ classId, className }: { classId: ClassId; className: string }) {
  const recommended = recommendedCharacteristics(classId);
  const [values, setValues] = useState(recommended);
  const character = createCharacterFromWizardInput({
    characterName: "",
    raceId: "race:krasnoludy",
    originId: "",
    classId,
    pathId: "",
    baseCharacteristics: values,
    grantChoices: {},
    size: "Średni",
  });
  const derived = deriveCharacter(character);
  return (
    <CharacteristicAssigner
      derived={derived}
      um={derived.magicSkill.total}
      use={characteristicUse(character)}
      values={values}
      recommended={recommended}
      className={className}
      onChange={setValues}
    />
  );
}

const meta = {
  title: "Creation/Steps/CharacteristicAssigner",
  component: Demo,
  args: { classId: "class:wojownik", className: "Wojownik" },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Warrior: Story = {};
export const Mage: Story = {
  args: { classId: "class:mag", className: "Mag" },
};
