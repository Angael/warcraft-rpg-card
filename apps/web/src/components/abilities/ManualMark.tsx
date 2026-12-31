/**
 * Why: a small mark on an ability or path option whose points the app does not count, so the player knows to keep them;
 * the hint says what exactly. Renders nothing for every other entry.
 * Use in: AbilityCard, AbilityDetail, PathOptionCard. Keep out: the list of entries (manualEntries.ts).
 */
import type { MissingGearFact } from "@/domain/character/missingGearFacts";
import { Tooltip } from "@/ui";
import { Hand } from "lucide-react";
import { Fragment } from "react";
import s from "./ManualMark.module.css";
import { MANUAL_ENTRIES } from "./manualEntries";

const gearHints = {
  armorKind: {
    label: "wskaż rodzaj pancerza",
    hint: "Wybierz go w ekwipunku przy każdej założonej części.",
  },
  weaponKind: {
    label: "wskaż rodzaj broni",
    hint: "Wybierz go w ekwipunku. Przy chwycie oburącz zaznacz też „Oburącz”.",
  },
  inUse: {
    label: "zaznacz, czego używasz",
    hint: "Zaznacz to w ekwipunku. Nagrodę przypisz w menu przedmiotu.",
  },
  magical: {
    label: "oznacz magiczne przedmioty",
    hint: "Zrób to w ekwipunku, a premia się doliczy.",
  },
};

export function ManualMark({
  missingGear,
  entryId,
  lead,
}: {
  missingGear?: MissingGearFact;
  entryId: string | undefined;
  /** Text before the mark when it continues a line. */
  lead?: string;
}) {
  const entry = entryId ? MANUAL_ENTRIES[entryId] : undefined;
  const marks = [];
  if (missingGear) marks.push(gearHints[missingGear]);
  if (entry)
    marks.push({
      hint: entry.hint,
      label: `${entry.part ? `${entry.part}: ` : ""}${entry.onBar ? "uzupełniaj na pasku" : "liczysz samodzielnie"}`,
    });
  return marks.map(({ label, hint }) => (
    <Fragment key={label}>
      {lead}
      <Tooltip label={hint}>
        {/* biome-ignore lint/a11y/noNoninteractiveTabindex: the hint must open from the keyboard too */}
        <span className={s.mark} tabIndex={0}>
          <Hand size={12} aria-hidden className={s.icon} />
          {label}
        </span>
      </Tooltip>
    </Fragment>
  ));
}
