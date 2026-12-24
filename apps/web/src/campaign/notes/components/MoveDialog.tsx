/**
 * Why: "Przenieś do…" for a note, folder or file: picks the folder or note it goes into (at its end), for touch and keyboards,
 * where dragging in the tree is clumsy. Places inside the moved branch are not offered.
 * Use in: the GM's notes. Keep out: the move itself (callers send a `place` edit).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { Button, ChoiceList, Group, Stack } from "@/ui";
import type { CampaignNote } from "@wrpg/campaign";
import { useState } from "react";
import { moveTargets } from "../noteTree";

const TOP = "top";

export function MoveDialog({
  notes,
  note,
  onMove,
  onClose,
}: {
  notes: readonly CampaignNote[];
  note: CampaignNote;
  /** null = the top level. */
  onMove: (parentId: string | null) => void;
  onClose: () => void;
}) {
  const targets = moveTargets(notes, note.id);
  const [picked, setPicked] = useState(note.parentId ?? TOP);
  return (
    <ResponsiveDialog
      opened
      onClose={onClose}
      size="sm"
      title={`Przenieś: ${note.title || "Bez tytułu"}`}
    >
      <Stack gap="md">
        <ChoiceList
          aria-label="Dokąd"
          minColumnWidth={600}
          value={picked}
          onChange={setPicked}
          options={targets.map(({ id, title, path }) => ({
            value: id ?? TOP,
            label: title,
            description:
              id === note.parentId || (id === null && !note.parentId)
                ? "Tu leży teraz"
                : path || undefined,
          }))}
        />
        <Group justify="flex-end" gap="sm">
          <Button variant="default" onClick={onClose}>
            Anuluj
          </Button>
          <Button
            disabled={picked === (note.parentId ?? TOP)}
            onClick={() => {
              onMove(picked === TOP ? null : picked);
              onClose();
            }}
          >
            Przenieś
          </Button>
        </Group>
      </Stack>
    </ResponsiveDialog>
  );
}
