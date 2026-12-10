import { creationChoicesOf } from "@/domain/character/creationOptions";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { GrantChoicePicker } from "./GrantChoicePicker";

function Demo({ entryId, index }: { entryId: string; index: number }) {
  const choice = creationChoicesOf(entryId)[index];
  const [value, setValue] = useState<string>();
  if (!choice) return null;
  return (
    <GrantChoicePicker
      choice={choice}
      value={value}
      onChange={(_, optionId) => setValue(optionId)}
    />
  );
}

const meta = {
  title: "Creation/Steps/GrantChoicePicker",
  component: Demo,
  args: { entryId: "class:wojownik", index: 0 },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Characteristic: Story = {};
export const StarterAbility: Story = { args: { entryId: "class:mnich" } };
export const AdvancedSkill: Story = { args: { entryId: "class:lowca" } };
export const ZandalariLoa: Story = {
  args: { entryId: "race:trolle_zandalari" },
};
