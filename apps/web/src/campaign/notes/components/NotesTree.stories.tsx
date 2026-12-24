import type { Meta, StoryObj } from "@storybook/react-vite";
import { applyNoteEdit, duplicateIds } from "@wrpg/campaign";
import { useState } from "react";
import { MOCK_NOTES } from "../mockNotes";
import { NotesTree, type NotesTreeProps } from "./NotesTree";

/** Drag a row onto, above or below another; Alt + arrows do the same. */
function Demo({ uploads }: Pick<NotesTreeProps, "uploads">) {
  const [notes, setNotes] = useState(MOCK_NOTES);
  const [selectedId, setSelectedId] = useState<string | null>("map");
  const [closed, setClosed] = useState(new Set<string>());
  const now = "2026-01-04T00:00:00Z";
  return (
    <div style={{ width: 300 }}>
      <NotesTree
        campaignId="mock"
        notes={notes}
        uploads={uploads}
        selectedId={selectedId}
        closed={closed}
        fileTargetId={null}
        onClosedChange={setClosed}
        onOpen={setSelectedId}
        onPlace={(id, place) =>
          setNotes(applyNoteEdit(notes, { type: "place", id, ...place }, now))
        }
        onShare={({ id }, shared) =>
          setNotes(applyNoteEdit(notes, { type: "share", id, shared }, now))
        }
        onRemove={({ id }) =>
          setNotes(applyNoteEdit(notes, { type: "remove", id }, now))
        }
        onDuplicate={({ id }) =>
          setNotes(
            applyNoteEdit(
              notes,
              { type: "duplicate", id, ids: duplicateIds(notes, id) },
              now,
            ),
          )
        }
        onMove={() => {}}
        onRename={({ id }, title) =>
          setNotes(applyNoteEdit(notes, { type: "update", id, title }, now))
        }
        onRetryUpload={() => {}}
        onDismissUpload={() => {}}
      />
    </div>
  );
}

const meta = {
  title: "Composites/Campaign/NotesTree",
  component: Demo,
  args: { uploads: [] },
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Tree: Story = {};

export const Uploading: Story = {
  args: {
    uploads: [
      {
        id: "a",
        parentId: null,
        title: "Jaskinia",
        progress: 0.4,
        error: null,
        canRetry: false,
      },
      {
        id: "b",
        parentId: null,
        title: "Nagranie",
        progress: 0,
        error: "Można dodać obrazy, filmy (MP4, WebM), pliki PDF i tekst.",
        canRetry: false,
      },
      {
        id: "c",
        parentId: null,
        title: "Wieża",
        progress: 0,
        error: "Nie udało się wysłać.",
        canRetry: true,
      },
    ],
  },
};
