/**
 * Why: purchase requirements of a book ability (stats, other abilities, exclusions) matter only while
 * buying it, so they live outside the rule text: a small warning box in the buy UI, never on the
 * owned card or in battle. The ones the character does not meet are marked; they only warn.
 * Use in: AbilityDetail and other places that offer an ability for purchase.
 */
import { renderDamageTags } from "@/components/abilities/DamageTagText";
import { FormulaText } from "@/components/shared/FormulaText";
import { cx } from "@/ui";
import { ShieldAlert, X } from "lucide-react";
import s from "./AbilityRequirements.module.css";

/** Requirements that forbid the purchase ("Nie można wykupić…") read as a ban, the rest as needs. */
const isExclusion = (text: string) => /^nie można/i.test(text);

export function AbilityRequirements({
  requirements = [],
  unmet = [],
  className,
}: {
  requirements?: readonly string[];
  /** The ones known to be unmet; may hold texts outside `requirements` ("poziom 5"). */
  unmet?: readonly { text: string }[];
  className?: string;
}) {
  const unmetTexts = new Set(unmet.map(({ text }) => text));
  const texts = [...new Set([...requirements, ...unmetTexts])];
  if (!texts.length) return null;
  return (
    <aside className={cx(s.box, className)} aria-label="Wymagania przy wykupie">
      <ShieldAlert size={14} className={s.icon} aria-hidden />
      <div className={s.body}>
        <span className={s.title}>Przy wykupie</span>
        <ul className={s.list}>
          {texts.map((text) => (
            <li
              key={text}
              data-exclusion={isExclusion(text) || undefined}
              data-unmet={unmetTexts.has(text) || undefined}
            >
              {isExclusion(text) ? null : (
                <span className={s.lead}>Wymaga: </span>
              )}
              <FormulaText
                text={text}
                values={null}
                renderText={renderDamageTags}
              />
              {unmetTexts.has(text) ? (
                <>
                  {" "}
                  <span className={s.unmet}>
                    <X size={12} strokeWidth={3} aria-hidden />
                    niespełnione
                  </span>
                </>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
