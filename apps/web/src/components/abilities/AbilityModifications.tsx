/**
 * Why: says which rules changed an ability (#35), one line per source: "Ścieżka: Druid Kła
 * (poziom 1): Forma Kota [arrow icon] Forma Kobry", "Talent (poziom 5): zmienia koszt, odnowienie"
 * plus the handbook note, verbatim. The new values themselves are in the card's stats, so they
 * are shown once.
 * Use in: AbilityCard, AbilityDetail. Data comes from ./derivedAbilityView.ts.
 */
import type { AbilityModificationLine } from "@/components/abilities/derivedAbilityView";
import { ArrowRight } from "lucide-react";
import s from "./AbilityModifications.module.css";

interface AbilityModificationsProps {
  modifications: AbilityModificationLine[];
  /** Battle view: no note lines. */
  compact?: boolean;
}

export function AbilityModifications({
  modifications,
  compact = false,
}: AbilityModificationsProps) {
  if (modifications.length === 0) return null;
  return (
    <ul className={s.list}>
      {modifications.map((line) => (
        <li key={line.key} className={s.line}>
          <span className={s.source}>{line.source}</span>
          {line.rename ? (
            <span className={s.rename}>
              {line.rename.from ? (
                <>
                  <span>{line.rename.from}</span>
                  <ArrowRight size={12} aria-label="zmienia się w" />
                </>
              ) : null}
              <span className={s.to}>{line.rename.to}</span>
            </span>
          ) : null}
          {line.fields.length ? (
            <span className={s.fields}>zmienia {line.fields.join(", ")}</span>
          ) : null}
          {line.note && !compact ? (
            <span className={s.note}>{line.note}</span>
          ) : null}
          {line.unapplied.length > 0 ? (
            <span className={s.unapplied}>
              Nie zastosowano (brak wartości bazowej):{" "}
              {line.unapplied.join("; ")}
            </span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
