/**
 * Why: handbook text uses light markup (packages/handbook/FORMAT.md): paragraphs, "### " headings,
 * "- " and "1. " lists, plus tables kept beside the text. This is the one place the sheet turns it
 * into real headings, lists and tables; numbers are resolved for the character.
 * The handbook prints many traits as "Nazwa – opis", so paragraphs may start in lower case: the
 * first letter is raised by CSS and the text itself stays verbatim.
 * Use in: every sheet view of rule text (AbilityCard, AbilityDetail, PathOptionCard, alchemy).
 * Keep out: stat lines (abilityText.ts splits them off first).
 */
import { FormulaText } from "@/components/shared/FormulaText";
import type { ChanceBonus, FormulaValues } from "@/lib/formula";
import { Table, cx } from "@/ui";
import type { AbilityTable } from "@wrpg/handbook";
import s from "./AbilityProse.module.css";
import { renderRuleText } from "./KeywordText";
import { parseProse } from "./proseBlocks";

interface AbilityProseProps {
  text: string;
  tables?: readonly AbilityTable[];
  chanceBonuses?: readonly ChanceBonus[];
  /** Override the character's values (stories); null shows the formulas. */
  values?: FormulaValues | null;
  className?: string;
}

export function AbilityProse({
  text,
  tables = [],
  chanceBonuses,
  values,
  className,
}: AbilityProseProps) {
  const rule = (value: string) => (
    <FormulaText
      text={value}
      chanceBonuses={chanceBonuses}
      values={values}
      renderText={renderRuleText}
    />
  );
  const blocks = (value: string) =>
    parseProse(value).map((block, i) => {
      if (block.kind === "heading")
        return (
          <h5 key={i} className={s.heading}>
            {block.text}
          </h5>
        );
      if (block.kind === "paragraph")
        return (
          <p key={i} className={s.paragraph}>
            {rule(block.text)}
          </p>
        );
      const items = block.items.map((item, j) => <li key={j}>{rule(item)}</li>);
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
