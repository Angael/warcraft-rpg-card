import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { AbilityNote } from "./AbilityNote";

const meta = {
  title: "Sheet/Abilities/Parts/AbilityNote",
  component: AbilityNote,
  args: {
    note: "MG: +1 do obrażeń po 5. poziomie.\nSzansa: UM + 10",
    editing: false,
    onEditingChange: () => {},
    onSave: () => {},
    values: null,
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 520 }}>
        <Story />
      </div>
    ),
  ],
  render: function Render(args) {
    const [note, setNote] = useState(args.note);
    const [editing, setEditing] = useState(args.editing);
    return (
      <AbilityNote
        {...args}
        note={note}
        editing={editing}
        onEditingChange={setEditing}
        onSave={args.onSave ? setNote : undefined}
      />
    );
  },
} satisfies Meta<typeof AbilityNote>;
export default meta;
type Story = StoryObj<typeof meta>;

export const View: Story = {};
export const Editing: Story = { args: { editing: true } };
export const EditingEmpty: Story = { args: { note: "", editing: true } };
export const ReadOnly: Story = { args: { onSave: undefined } };
export const Compact: Story = { args: { compact: true } };
