import { createCompanionBlock } from "@/domain/companions/companionStats";
import { withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AddStatDialog } from "./AddStatDialog";
import { CompanionAbilitiesDialog } from "./CompanionAbilitiesDialog";
import { CompanionCreateDialog } from "./CompanionCreateDialog";
import { CompanionPickerDialog } from "./CompanionPickerDialog";
import { STORY_COMPANIONS, loadRider } from "./companionFixture";

const noop = () => {};
const meta = {
  title: "Sheet/Companions/Dialogs",
  component: CompanionPickerDialog,
  args: { onClose: noop, onPick: noop, onCustom: noop },
  loaders: [loadRider],
  decorators: [withCharacter],
} satisfies Meta<typeof CompanionPickerDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PickMount: Story = {};
export const PickSummon: Story = { args: { initialKind: "summon" } };
export const OwnMount: Story = {
  render: () => (
    <CompanionCreateDialog
      companion={{
        ...STORY_COMPANIONS[0]!,
        name: "",
        creatureId: undefined,
        block: createCompanionBlock(),
      }}
      onClose={noop}
      onSave={noop}
    />
  ),
};
export const BoneMount: Story = {
  render: () => (
    <CompanionCreateDialog
      companion={STORY_COMPANIONS[1]!}
      onClose={noop}
      onSave={noop}
    />
  ),
};
export const AddStat: Story = {
  render: () => (
    <AddStatDialog
      companion={STORY_COMPANIONS[0]!}
      stats={[
        ["parry", "Parada"],
        ["stealth", "Ukrycie"],
      ]}
      name="Gallant"
      onClose={noop}
      onSave={noop}
    />
  ),
};
export const Abilities: Story = {
  render: () => (
    <CompanionAbilitiesDialog
      abilities={STORY_COMPANIONS[2]!.modifications!.abilities!}
      name="Zgryz"
      onClose={noop}
      onSave={noop}
    />
  ),
};
