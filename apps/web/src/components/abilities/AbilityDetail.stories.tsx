import { buildAbilityItems } from "@/components/abilities/abilityItems";
import { buildAbilityBook } from "@/domain/abilities/abilityBook";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { createMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AbilityDetail } from "./AbilityDetail";
import { type EditorEntry, buildEditorGroups } from "./abilityEditorEntries";

const entriesWith = (remainingPu: number) => {
  const character = createMockCharacter();
  character.abilities.abilities.push({
    name: "Dar Szamana",
    description: "Raz na sesję możesz przerzucić test.",
    puCost: 1,
    bought: true,
  });
  const derived = deriveCharacter(character);
  return buildEditorGroups(
    buildAbilityBook({
      classId: character.classId,
      level: character.experience.level,
      derived,
      remainingPu,
    }),
    buildAbilityItems(character.abilities.abilities, derived),
    derived,
  ).flatMap((group) => group.entries);
};

const find = (pick: (entry: EditorEntry) => boolean, remainingPu = 5) => {
  const found = entriesWith(remainingPu).find(pick);
  if (!found) throw new Error("no such entry");
  return found;
};
const isOpen = (entry: EditorEntry) =>
  !entry.ownership && entry.offer?.state.kind === "open";

const meta = {
  title: "Composites/AbilityDetail",
  component: AbilityDetail,
  args: {
    entry: find(isOpen),
    paidPu: 0,
    onBuy: () => {},
    onRemove: () => {},
    onEdit: () => {},
    onNoteSave: () => {},
  },
} satisfies Meta<typeof AbilityDetail>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ToBuy: Story = {};
export const TooExpensive: Story = { args: { entry: find(isOpen, 0) } };
export const Bought: Story = {
  args: { entry: find((e) => e.ownership === "bought"), paidPu: 1 },
};
export const Granted: Story = {
  args: { entry: find((e) => e.ownership === "granted") },
};
export const Custom: Story = {
  args: { entry: find((e) => e.ownership === "custom"), paidPu: 1 },
};
export const Locked: Story = {
  args: {
    entry: find((e) => !e.ownership && e.offer?.state.kind === "locked"),
  },
};
