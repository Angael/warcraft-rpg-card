/**
 * Why: a small mark on an ability or path option whose points the app does not count, so the player knows to keep them;
 * the hint says what exactly. Renders nothing for every other entry.
 * Use in: AbilityCard, AbilityDetail, PathOptionCard. Keep out: the list of entries (manualEntries.ts).
 */
import { Tooltip } from "@/ui";
import { Hand } from "lucide-react";
import s from "./ManualMark.module.css";
import { MANUAL_ENTRIES } from "./manualEntries";

export function ManualMark({
  entryId,
  lead,
}: {
  entryId: string | undefined;
  /** Text before the mark when it continues a line. */
  lead?: string;
}) {
  const entry = entryId ? MANUAL_ENTRIES[entryId] : undefined;
  if (!entry) return null;
  return (
    <>
      {lead}
      <Tooltip label={entry.hint}>
        {/* biome-ignore lint/a11y/noNoninteractiveTabindex: the hint must open from the keyboard too */}
        <span className={s.mark} tabIndex={0}>
          <Hand size={12} aria-hidden className={s.icon} />
          {entry.part ? `${entry.part}: liczysz` : "liczysz"} samodzielnie
        </span>
      </Tooltip>
    </>
  );
}
