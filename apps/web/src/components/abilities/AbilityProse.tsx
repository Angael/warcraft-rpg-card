/**
 * Why: handbook text uses light markup (packages/handbook/FORMAT.md): paragraphs, "### " headings,
 * "- " and "1. " lists, plus tables kept beside the text. This is the one place the sheet turns it
 * into real headings, lists and tables; numbers are resolved for the character.
 * The handbook prints many traits as "Nazwa – opis", so paragraphs may start in lower case: the
 * first letter is raised by CSS and the text itself stays verbatim.
 * Use in: every sheet view of rule text (AbilityCard, AbilityDetail, PathOptionCard, alchemy).
 * Keep out: stat lines (abilityText.ts splits them off first).
 */
import { withSummons } from "@/components/companions/summoning/SummonPhrase";
import { FormulaText } from "@/components/shared/FormulaText";
import type { ChanceBonus, FormulaValues } from "@/lib/formula";
import { Table, cx } from "@/ui";
import type { AbilitySummon, AbilityTable } from "@wrpg/handbook";
import type { ReactNode } from "react";
import s from "./AbilityProse.module.css";
import { renderRuleText } from "./KeywordText";
import { parseProse } from "./proseBlocks";

export interface ProseAction {
  at: string;
  button: ReactNode;
}

interface AbilityProseProps {
  text: string;
  tables?: readonly AbilityTable[];
  chanceBonuses?: readonly ChanceBonus[];
  /** Override the character's values (stories); null shows the formulas. */
  values?: FormulaValues | null;
  /** Phrases that call creatures: each opens the creature, and the sheet's owner calls it from there. */
  summons?: readonly AbilitySummon[];
  canSummon?: boolean;
  /** Prototype (#164): a button at the heading or list item that starts with these words. */
  actions?: readonly ProseAction[];
  className?: string;
}

export function AbilityProse({
  text,
  tables = [],
  chanceBonuses,
  values,
  summons,
  canSummon,
  actions = [],
  className,
}: AbilityProseProps) {
  const rule = withSummons(summons, canSummon, (value) => (
    <FormulaText
      text={value}
      chanceBonuses={chanceBonuses}
      values={values}
      renderText={renderRuleText}
    />
  ));
  const withAction = (words: string, content: ReactNode) => {
    const action = actions.find(({ at }) => words.startsWith(at));
    return action ? (
      <div className={s.withAction}>
        <div>{content}</div>
        {action.button}
      </div>
    ) : (
      content
    );
  };
  const blocks = (value: string) =>
    parseProse(value).map((block, i) => {
      if (block.kind === "heading")
        return (
          <h5 key={i} className={s.heading}>
            {withAction(block.text, block.text)}
          </h5>
        );
      if (block.kind === "paragraph")
        return (
          <p key={i} className={s.paragraph}>
            {rule(block.text)}
          </p>
        );
      const items = block.items.map((item, j) => (
        <li key={j}>{withAction(item, rule(item))}</li>
      ));
      return block.ordered ? (
        <ol key={i} className={s.list} start={block.start}>
          {items}
        </ol>
      ) : (
        <ul key={i} className={s.list}>
          {items}
        </ul>
      );
    });
  return (
    <div className={cx(s.prose, className)}>
      {blocks(text)}
      {tables.map((table) => (
        <Table key={table.name} density="compact" aria-label={table.name}>
          <thead>
            <tr>
              {table.columns.map((column, i) => (
                <th key={i}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j} className={j === 0 ? s.rowName : undefined}>
                    {cell.includes("\n") ? (
                      <div className={s.prose}>{blocks(cell)}</div>
                    ) : (
                      rule(cell)
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
      ))}
    </div>
  );
}
