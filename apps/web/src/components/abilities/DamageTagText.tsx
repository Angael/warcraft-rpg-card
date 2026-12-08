/**
 * Why: shows the handbook's damage-type tags ("[Ogień]") inside ability text as typeset small caps in
 * the damage type's colour, led by a diamond, so they read as part of the line rather than as pills.
 * Use in: FormulaText's `renderText` for ability prose and stat values (renderDamageTags).
 */
import { splitDamageTags } from "@/components/abilities/damageTags";
import { type CSSProperties, Fragment, type ReactNode } from "react";
import s from "./DamageTagText.module.css";

export const renderDamageTags = (text: string): ReactNode => {
  const parts = splitDamageTags(text);
  if (parts.length === 1 && typeof parts[0] === "string") return text;
  return parts.map((part, i) =>
    typeof part === "string" ? (
      <Fragment key={i}>{part}</Fragment>
    ) : (
      <span key={i} className={s.tags}>
        {part.map((tag) => (
          <span
            key={tag.label}
            className={s.tag}
            style={{ "--tag-tone": `var(--tone-${tag.tone})` } as CSSProperties}
          >
            {tag.label}
          </span>
        ))}
      </span>
    ),
  );
};
