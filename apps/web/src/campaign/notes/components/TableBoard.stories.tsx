import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { MOCK_NOTES } from "../mockNotes";
import { TableBoard } from "./TableBoard";

function Demo({ compact }: { compact: boolean }) {
  const [notes, setNotes] = useState(MOCK_NOTES);
  return (
    <TableBoard
      campaignId="mock"
      notes={notes}
      compact={compact}
      onOpen={() => {}}
      onShare={(note, shared) =>
        setNotes(
          notes.map((n) =>
            n.id === note.id
              ? { ...n, sharedAt: shared ? new Date().toISOString() : null }
              : n,
          ),
        )
      }
    />
  );
}

const meta = {
  title: "Composites/Campaign/TableBoard",
  component: Demo,
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const NotesPage: Story = { args: { compact: false } };
export const TablePage: Story = { args: { compact: true } };
