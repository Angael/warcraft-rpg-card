import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { MOCK_NOTES } from "../mockNotes";
import { TableBoard } from "./TableBoard";

/** On the GM's page the two places are on the table and on the GM's screen. */
function Demo() {
  const [notes, setNotes] = useState(MOCK_NOTES);
  const [on, setOn] = useState<HTMLElement | null>(null);
  const [under, setUnder] = useState<HTMLElement | null>(null);
  return (
    <div style={{ display: "grid", gap: 24, maxWidth: 430 }}>
      <div ref={setOn} />
      <div ref={setUnder} />
      <TableBoard
        campaignId="mock"
        notes={notes}
        slots={{ on, under }}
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
    </div>
  );
}

const meta = {
  title: "Composites/Campaign/TableBoard",
  component: Demo,
} satisfies Meta<typeof Demo>;
export default meta;

export const TablePage: StoryObj<typeof meta> = {};
