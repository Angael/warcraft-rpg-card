import { recommendedCharacteristics } from "@/domain/character/creation";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { CharacteristicAssigner } from "./CharacteristicAssigner";

function Demo({ classId, className }: { classId: string; className: string }) {
  const recommended = recommendedCharacteristics(classId);
  const [values, setValues] = useState(recommended);
  return (
    <CharacteristicAssigner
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
