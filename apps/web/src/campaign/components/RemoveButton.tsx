/**
 * Why: the bin on every creature of the GM's board. It asks in a tip beside it; while the GM is removing one after another
 * (removeStreak) the next ones go at once, and all the bins turn red to say so.
 * Use in: ParticipantRow. Keep out: sending the removal (callers pass `onRemove`).
 */
import { ConfirmTip, IconButton } from "@/ui";
import { Trash2 } from "lucide-react";
import { removeInStreak, useRemoveStreak } from "../removeStreak";
import s from "./RemoveButton.module.css";

/** The row is gone with its button: from the keyboard, the focus goes on to the nearest bin. */
const nextBin = (id: string) => {
  const bins = [...document.querySelectorAll<HTMLElement>("[data-remove]")];
  const at = bins.findIndex(({ dataset }) => dataset.remove === id);
  return bins[at + 1] ?? bins[at - 1];
};

export function RemoveButton({
  id,
  name,
  onRemove,
}: {
  id: string;
  name: string;
  onRemove: () => void;
}) {
  const isStreak = useRemoveStreak();
  return (
    <ConfirmTip
      question="Usunąć?"
      confirm="Usuń"
      skip={isStreak}
      onConfirm={() =>
        removeInStreak(() => {
          const next = nextBin(id);
          onRemove();
          requestAnimationFrame(() => next?.focus({ preventScroll: true }));
        })
      }
      trigger={
        <IconButton
          className={s.bin}
          size={34}
          tooltip={null}
          aria-label={`Usuń: ${name}`}
          data-remove={id}
          data-armed={isStreak || undefined}
        >
          <Trash2 size={17} />
        </IconButton>
      }
    />
  );
}
