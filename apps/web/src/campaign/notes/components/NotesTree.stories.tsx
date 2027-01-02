import type { Meta, StoryObj } from "@storybook/react-vite";
import { type CampaignNote, applyNoteEdit, duplicateIds } from "@wrpg/campaign";
import { useState } from "react";
import { MOCK_NOTES } from "../mockNotes";
import { NotesTree } from "./NotesTree";

const LEVELS = ["games", "dnd", "Ashenford", "rozdziały", "manor", "postacie"];
/** Folders in folders with long names, and more notes than fit: only the rows on screen are drawn. */
const MANY: CampaignNote[] = [
  ...LEVELS.map(
    (title, i): CampaignNote => ({
      id: `level-${i}`,
      parentId: i ? `level-${i - 1}` : null,
      kind: "folder",
      title,
      text: "",
      sharedAt: null,
    }),
  ),
  ...Array.from(
    { length: 900 },
    (_, i): CampaignNote => ({
      id: `many-${i}`,
      parentId: `level-${i % LEVELS.length}`,
      kind: "note",
      title: `wniosek-dzwony-wybijają-godzinę-${i}`,
      text: "",
      sharedAt: i % 7 ? null : "2026-01-03T00:00:00Z",
    }),
  ),
];

/** Drag a row onto, above or below another; Alt + arrows do the same. */
function Demo({
  start,
  width,
  renaming,
}: { start: CampaignNote[]; width: number; renaming?: string }) {
  const [notes, setNotes] = useState(start);
  const [renamingId, setRenamingId] = useState(renaming ?? null);
  const [selectedId, setSelectedId] = useState<string | null>("map");
  const [closed, setClosed] = useState(new Set<string>());
  const now = "2026-01-04T00:00:00Z";
  return (
    <div style={{ width, height: 560, display: "flex" }}>
      <NotesTree
        campaignId="mock"
        notes={notes}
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
        renamingId={renamingId}
        onRenamingChange={setRenamingId}
      />
    </div>
  );
}

const meta = {
  title: "Composites/Campaign/NotesTree",
  component: Demo,
  args: { start: MOCK_NOTES, width: 340 },
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Tree: Story = {};

/** A new folder starts with its name being written. */
export const Naming: Story = { args: { renaming: "act2" } };

export const ManyDeep: Story = { args: { start: MANY } };
