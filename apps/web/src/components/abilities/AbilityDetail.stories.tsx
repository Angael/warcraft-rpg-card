import { buildAbilityItems } from "@/components/abilities/abilityItems";
import {
  abilityBookInputOf,
  buildAbilityBook,
} from "@/domain/abilities/abilityBook";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import {
  createAbilityPoolCharacter,
  createMockCharacter,
} from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AbilityDetail } from "./AbilityDetail";
import { type EditorEntry, buildEditorGroups } from "./abilityEditorEntries";

const entriesWith = (remainingPu: number, create = createMockCharacter) => {
  const character = create();
  character.abilities.abilities.push({
    name: "Dar Szamana",
    description: "Raz na sesję możesz przerzucić test.",
    puCost: 1,
    bought: true,
  });
  const derived = deriveCharacter(character);
  return buildEditorGroups(
    buildAbilityBook(abilityBookInputOf(character, derived, remainingPu)),
    buildAbilityItems(character.abilities.abilities, derived),
    derived,
  ).flatMap((group) => group.entries);
};

const find = (
  pick: (entry: EditorEntry) => boolean,
  remainingPu = 5,
  create = createMockCharacter,
) => {
  const found = entriesWith(remainingPu, create).find(pick);
  if (!found) throw new Error("no such entry");
  return found;
};
const isOpen = (entry: EditorEntry) =>
  !entry.ownership && entry.offer?.state.kind === "open";

const meta = {
  title: "Sheet/Abilities/AbilityDetail",
  component: AbilityDetail,
  args: {
    entry: find(isOpen),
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
  args: { entry: find((e) => e.ownership === "bought") },
};
export const Granted: Story = {
  args: { entry: find((e) => e.ownership === "granted") },
};
/** Granted and also bought: only the purchase can be removed. */
export const GrantedAndBought: Story = {
  args: {
    entry: { ...find((e) => e.ownership === "granted"), removable: true },
  },
};
export const Custom: Story = {
  args: { entry: find((e) => e.ownership === "custom") },
};
export const Locked: Story = {
  args: {
    entry: find((e) => !e.ownership && e.offer?.state.kind === "locked"),
  },
};
/** An unmet requirement only warns: the purchase stays possible. */
export const UnmetRequirement: Story = {
  args: {
    entry: find(
      (e) => e.key === "ability:odnowienie:strefa_korzeni",
      5,
      createAbilityPoolCharacter,
    ),
  },
};
/** A restricted pool pays a part of the price. */
export const PaidFromPool: Story = {
  args: {
    entry: find(
      (e) =>
        isOpen(e) &&
        !e.offer?.unmet.length &&
        (e.offer?.generalPrice ?? 0) > 0 &&
        (e.offer?.generalPrice ?? 0) < (e.offer?.price ?? 0),
      5,
      createAbilityPoolCharacter,
    ),
  },
};
/** Bought, then taken away by a path. */
export const Lost: Story = {
  args: {
    entry: {
      ...find((e) => e.ownership === "bought"),
      lostBy: ["Ścieżka: Druid Kła (poziom 1)"],
    },
  },
};
/** Not owned and taken away by a path: it can't be bought. */
export const LostNotOwned: Story = {
  args: {
    entry: {
      ...find((e) => !e.ownership && e.offer?.state.kind === "locked"),
      lostBy: ["Ścieżka: Druid Kła (poziom 1)"],
    },
  },
};
