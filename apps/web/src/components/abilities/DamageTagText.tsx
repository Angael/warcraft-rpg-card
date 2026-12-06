/**
 * Why: shows the handbook's damage-type tags ("[Ogień]") as small chips inside ability text.
 * Use in: FormulaText's `renderText` for ability prose and stat values (renderDamageTags).
 */
import { splitDamageTags } from "@/components/abilities/damageTags";
import { Chip } from "@/ui";
import { Fragment, type ReactNode } from "react";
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
          <Chip key={tag.label} size="sm" tone={tag.tone} className={s.tag}>
            {tag.label}
          </Chip>
        ))}
      </span>
    ),
  );
};
