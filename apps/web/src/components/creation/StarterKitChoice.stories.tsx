import { CLASS_STARTER_KITS } from "@/data/starterKits";

import type { ClassId } from "@/types/enums";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { StarterKitChoice } from "./StarterKitChoice";

function Demo({ classId }: { classId: ClassId }) {
  const kit = CLASS_STARTER_KITS[classId] ?? { choices: [], items: [] };
  const [included, setIncluded] = useState(true);
  const [selections, setSelections] = useState<Record<string, string>>(
    Object.fromEntries(
      kit.choices.map((c) => [c.choiceId, c.options[0]?.optionId ?? ""]),
    ),
  );
  return (
    <StarterKitChoice
      kit={kit}
      included={included}
      setIncluded={setIncluded}
      selections={selections}
      setSelection={(choiceId, optionId) =>
        setSelections((prev) => ({ ...prev, [choiceId]: optionId }))
      }
    />
  );
}

const meta = {
  title: "Creation/Steps/StarterKitChoice",
  component: Demo,
  args: { classId: "class:wojownik" },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Warrior: Story = {};
export const Rogue: Story = { args: { classId: "class:lotr" } };
export const Mage: Story = { args: { classId: "class:mag" } };
