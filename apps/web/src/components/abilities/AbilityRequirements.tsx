/**
 * Why: purchase requirements of a book ability (stats, other abilities, exclusions) matter only while
 * buying it, so they live outside the rule text: a small warning box in the buy UI, never on the
 * owned card or in battle.
 * Use in: the ability book browser and other places that offer an ability for purchase.
 */
import { renderDamageTags } from "@/components/abilities/DamageTagText";
import { FormulaText } from "@/components/shared/FormulaText";
import { cx } from "@/ui";
import { ShieldAlert } from "lucide-react";
import s from "./AbilityRequirements.module.css";

/** Requirements that forbid the purchase ("Nie można wykupić…") read as a ban, the rest as needs. */
const isExclusion = (text: string) => /^nie można/i.test(text);

export function AbilityRequirements({
  requirements,
  className,
}: {
  requirements?: readonly string[];
  className?: string;
}) {
  if (!requirements?.length) return null;
  return (
    <aside className={cx(s.box, className)} aria-label="Wymagania przy wykupie">
      <ShieldAlert size={14} className={s.icon} aria-hidden />
      <div className={s.body}>
        <span className={s.title}>Przy wykupie</span>
        <ul className={s.list}>
          {requirements.map((text) => (
            <li key={text} data-exclusion={isExclusion(text) || undefined}>
              {isExclusion(text) ? null : (
                <span className={s.lead}>Wymaga: </span>
              )}
              <FormulaText
                text={text}
                values={null}
                renderText={renderDamageTags}
              />
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
