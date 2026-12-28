import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { MOCK_NOTES } from "../mockNotes";
import { NotePane } from "./NotePane";

function Demo({
  noteId,
  privateNote = false,
}: { noteId: string; privateNote?: boolean }) {
  const [notes, setNotes] = useState(
    MOCK_NOTES.filter((n) => !privateNote || n.kind === "note").map((n) =>
      privateNote && n.id === noteId
        ? {
            ...n,
            recipient: "character:1:sali",
            sharedAt: "2026-01-04T00:00:00Z",
          }
        : n,
    ),
  );
  const note = notes.find(({ id }) => id === noteId);
  if (!note) return null;
  const change = (next: Partial<typeof note>) =>
    setNotes(notes.map((n) => (n === note ? { ...n, ...next } : n)));
  return (
    <NotePane
      campaignId="mock"
      recipients={[
        { name: "Sali", ownerName: "Ala", participantId: "character:1:sali" },
      ]}
      onDeliver={(recipient) =>
        change({ recipient, sharedAt: new Date().toISOString() })
      }
      notes={notes}
      note={note}
      isNew={false}
      onEdit={change}
      onShare={(_, shared, drawing) =>
        change({
          recipient: shared ? note.recipient : undefined,
          sharedAt: shared ? "2026-01-04T00:00:00Z" : null,
          ...(drawing === undefined ? {} : { drawingHidden: !drawing }),
        })
      }
      onDraw={(_, drawing) => change({ drawing })}
      onMap={(_, map) => change({ map: map ?? undefined })}
      onOpen={() => {}}
      onRemove={() => {}}
      onAddNote={() => {}}
      onAddFiles={() => {}}
      onDuplicate={() => {}}
    />
  );
}

const meta = {
  title: "Composites/Campaign/NotePane",
  component: Demo,
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Private: Story = { args: { noteId: "port", privateNote: true } };
export const Note: Story = { args: { noteId: "port" } };
export const Picture: Story = { args: { noteId: "map" } };
export const Folder: Story = { args: { noteId: "act2" } };
export const Video: Story = { args: { noteId: "intro" } };
export const Pdf: Story = { args: { noteId: "rules" } };
