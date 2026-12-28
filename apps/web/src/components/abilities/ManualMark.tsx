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
    hint: "W ekwipunku wybierz rodzaj pancerza przy każdej założonej części.",
  },
  weaponKind: {
    label: "wskaż rodzaj broni",
    hint: "W ekwipunku wybierz rodzaj używanej broni. Jeśli trzymasz ją oburącz, zaznacz też „Oburącz”.",
  },
  inUse: {
    label: "zaznacz, czego używasz",
    hint: "W ekwipunku zaznacz przedmioty, których teraz używasz. Jeśli to nagroda, przypisz ją w menu przedmiotu.",
  },
  magical: {
    label: "oznacz magiczne przedmioty",
    hint: "W ekwipunku oznacz używane przedmioty magiczne, żeby uwzględnić premię.",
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
      label: `${entry.part ? `${entry.part}: liczysz` : "liczysz"} samodzielnie`,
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
