import { CLASS_STARTER_KITS } from "@/data/starting/classStarterKits";
import { CLASS_ID } from "@/domain/character/v1IdentityIds";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { StarterKitChoice } from "./StarterKitChoice";

function Demo({ classId }: { classId: keyof typeof CLASS_STARTER_KITS }) {
  const kit = CLASS_STARTER_KITS[classId];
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
  title: "Composites/StarterKitChoice",
  component: Demo,
  args: { classId: CLASS_ID.wojownik },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Warrior: Story = {};
export const Rogue: Story = { args: { classId: CLASS_ID.lotr } };
export const Mage: Story = { args: { classId: CLASS_ID.mag } };
