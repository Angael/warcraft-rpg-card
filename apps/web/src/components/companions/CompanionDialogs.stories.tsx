import { withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CompanionEditorDialog } from "./CompanionEditorDialog";
import { CompanionPickerDialog } from "./CompanionPickerDialog";
import { STORY_COMPANIONS, loadRider } from "./companionFixture";

const noop = () => {};
const meta = {
  title: "Sheet/Companions/Dialogs",
  component: CompanionPickerDialog,
  args: { kind: "mount", onClose: noop, onPick: noop, onCustom: noop },
  loaders: [loadRider],
  decorators: [withCharacter],
} satisfies Meta<typeof CompanionPickerDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PickMount: Story = {};
export const PickSummon: Story = { args: { kind: "summon" } };
/** „Zmień statystyki” opens the whole block. */
export const Edit: Story = {
  render: () => (
    <CompanionEditorDialog
      companion={STORY_COMPANIONS[1]!}
      onClose={noop}
      onSave={noop}
    />
  ),
};
