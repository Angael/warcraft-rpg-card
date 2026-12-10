import {
  type AbilityDraft,
  createEmptyAbilityDraft,
} from "@/domain/abilities/editor";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { CustomAbilityForm } from "./CustomAbilityForm";

function Stateful({ initial }: { initial: AbilityDraft }) {
  const [draft, setDraft] = useState(initial);
  return (
    <div style={{ maxWidth: 640 }}>
      <CustomAbilityForm draft={draft} onChange={setDraft} />
    </div>
  );
}

const meta = {
  title: "Sheet/Abilities/CustomAbilityForm",
  component: Stateful,
  args: { initial: createEmptyAbilityDraft() },
} satisfies Meta<typeof Stateful>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = {
  args: {
    initial: {
      name: "Błogosławieństwo Mistrza Gry",
      description: "Raz na sesję możesz przerzucić jeden test.",
      isPassive: true,
      puCost: 1.5,
    },
  },
};
