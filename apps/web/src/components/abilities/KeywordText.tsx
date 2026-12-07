/**
 * Why: explains handbook keywords where a card prints them: each tag of the "Typ" line and valued
 * keywords in the rule text ("Uśpienie (10)") show the keyword's rule on hover or tap.
 * Use in: AbilityCard, AbilityDetail, AbilityProse. Lookup: domain/abilities/abilityKeywords.ts.
 */
import {
  splitTypeTags,
  splitValuedKeywords,
  typeKeyword,
} from "@/domain/abilities/abilityKeywords";
import { Tooltip } from "@/ui";
import { Fragment, type ReactNode } from "react";
import { renderDamageTags } from "./DamageTagText";
import s from "./KeywordText.module.css";

function Keyword({ text }: { text: string }) {
  const keyword = typeKeyword(text);
  if (!keyword) return text;
  return (
    <Tooltip kicker="Słowo kluczowe" title={keyword.name} label={keyword.text}>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users open the tooltip by focus */}
      <span className={s.keyword} tabIndex={0}>
        {text}
      </span>
    </Tooltip>
  );
}

/** "pocisk, grad (3)" with every known tag explained. */
export function AbilityTypeTags({ value }: { value: string }) {
  return splitTypeTags(value).map((tag, i) => (
    <Fragment key={i}>
      {i > 0 ? ", " : null}
      <Keyword text={tag} />
    </Fragment>
  ));
}

/** FormulaText's `renderText` for rule text: damage types as chips, valued keywords explained. */
export const renderRuleText = (text: string): ReactNode => {
  const parts = splitValuedKeywords(text);
  if (parts.length === 1) return renderDamageTags(text);
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i % 2 ? <Keyword text={part} /> : renderDamageTags(part)}
    </Fragment>
  ));
};
