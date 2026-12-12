/**
 * Why: the one mark for what the app can't count about a number (a condition the GM judges, a dice
 * bonus, a reminder): a small icon beside the value, the notes in its tooltip.
 * Use in: any combat number with notes (basic attack rows, ability cards, the attack tile).
 * Keep out: deciding what isn't counted (`domain/combat/combatChance`).
 */
import type { NotCountedNote } from "@/domain/combat/combatChance";
import { Tooltip } from "@/ui";
import { MessageCircleQuestion } from "lucide-react";
import s from "./NotCounted.module.css";

export function NotCounted({ notes }: { notes: readonly NotCountedNote[] }) {
  if (!notes.length) return null;
  return (
    <Tooltip
      kicker="Nie liczone przez aplikację"
      content={
        <ul className={s.list}>
          {notes.map((note, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static list
            <li key={i}>
              <strong>{note.source}</strong> {note.note}
            </li>
          ))}
        </ul>
      }
    >
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: opens the notes from the keyboard */}
      <span
        className={s.mark}
        role="img"
        aria-label={`Nie liczone: ${notes.map((n) => n.source).join(", ")}`}
      >
        <MessageCircleQuestion size={14} aria-hidden />
      </span>
    </Tooltip>
  );
}
