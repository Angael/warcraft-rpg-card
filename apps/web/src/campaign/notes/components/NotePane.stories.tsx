import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { MemoryRouter } from "react-router";
import { MOCK_NOTES } from "../mockNotes";
import { NotePane } from "./NotePane";

function Demo({ noteId }: { noteId: string }) {
  const [notes, setNotes] = useState(MOCK_NOTES);
  const note = notes.find(({ id }) => id === noteId);
  if (!note) return null;
  const change = (next: Partial<typeof note>) =>
    setNotes(notes.map((n) => (n === note ? { ...n, ...next } : n)));
  return (
    <MemoryRouter>
      <NotePane
        campaignId="mock"
        notes={notes}
        note={note}
        isNew={false}
        onEdit={change}
        onShare={(_, shared, drawing) =>
          change({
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
    </MemoryRouter>
  );
}

const meta = {
  title: "Composites/Campaign/NotePane",
  component: Demo,
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Note: Story = { args: { noteId: "port" } };
export const Picture: Story = { args: { noteId: "map" } };
export const Folder: Story = { args: { noteId: "act2" } };
export const Video: Story = { args: { noteId: "intro" } };
export const Pdf: Story = { args: { noteId: "rules" } };
