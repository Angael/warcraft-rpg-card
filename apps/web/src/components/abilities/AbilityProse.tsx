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
import { advancesOf } from "@/domain/abilities/advances";
import type { ChanceBonus, FormulaValues } from "@/lib/formula";
import { Table, cx } from "@/ui";
import {
  type AbilitySummon,
  type AbilityTable,
  stripLinks,
} from "@wrpg/handbook";
import { Fragment, type ReactNode } from "react";
import s from "./AbilityProse.module.css";
import { renderRuleText } from "./KeywordText";
import { parseProse } from "./proseBlocks";

export interface ProseAction {
  at: string;
  button: ReactNode;
  /** What is left of the things it takes. */
  stock?: ReactNode;
}

/** The block of the text each action belongs to. An action whose words a path has replaced is left out. */
export const placeActions = <A extends { at: string }>(
  text: string,
  actions: readonly A[],
): ReadonlyMap<string, A[]> => {
  const placed = new Map<string, A[]>();
  if (!actions.length) return placed;
  const blocks = parseProse(text);
  const starts = blocks.flatMap((block) =>
    block.kind === "heading"
      ? [block.text]
      : block.kind === "paragraph"
        ? []
        : block.items,
  );
  const paragraphs = blocks.flatMap((block) =>
    block.kind === "paragraph" ? [block.text] : [],
  );
  for (const action of actions) {
    const block =
      starts.find((words) => stripLinks(words).startsWith(action.at)) ??
      paragraphs.find((words) => stripLinks(words).includes(action.at));
    if (block !== undefined)
      placed.set(block, [...(placed.get(block) ?? []), action]);
  }
  return placed;
};

/** The name of an action, what is left for it under the name, and its button at the end of the row. */
export function ActionRow({
  actions,
  children,
}: { actions: readonly ProseAction[]; children: ReactNode }) {
  return (
    <div className={s.actionRow}>
      <div className={s.about}>
        {children}
        {actions.map(({ at, stock }) => (
          <Fragment key={at}>{stock}</Fragment>
        ))}
      </div>
      <div className={s.actions}>
        {actions.map(({ at, button }) => (
          <Fragment key={at}>{button}</Fragment>
        ))}
      </div>
    </div>
  );
}

interface AbilityProseProps {
  text: string;
  tables?: readonly AbilityTable[];
  chanceBonuses?: readonly ChanceBonus[];
  /** Override the character's values (stories); null shows the formulas. */
  values?: FormulaValues | null;
  /** Phrases that call creatures: each opens the creature. */
  summons?: readonly AbilitySummon[];
  /** A button at the heading or list item that starts with these words, or at the paragraph that has them. */
  actions?: readonly ProseAction[];
  /** The "Awanse" the character has of this ability: the parts that wait for more are dimmed. */
  advances?: AbilityAdvances;
  className?: string;
}

export interface AbilityAdvances {
  /** The level it was gained at. */
  from: number;
  count: number;
}

/** Beside "Awanse (5)": whether that part works, or from which level it will. */
function AdvanceMark({
  needed,
  advances: { from, count },
}: { needed: number; advances: AbilityAdvances }) {
  return (
    <span className={s.advance} data-earned={needed <= count || undefined}>
      {needed <= count ? "działa" : `od ${from + needed}. poziomu`}
    </span>
  );
}

export function AbilityProse({
  text,
  tables = [],
  chanceBonuses,
  values,
  summons,
  actions = [],
  advances,
  className,
}: AbilityProseProps) {
  const rule = withSummons(summons, (value) => (
    <FormulaText
      text={value}
      chanceBonuses={chanceBonuses}
      values={values}
      renderText={renderRuleText}
    />
  ));
  const placed = placeActions(text, actions);
  /** Long words keep the whole width: their buttons stand under them. */
  const withAction = (block: string, content: ReactNode) => {
    const here = placed.get(block);
    return here ? (
      <>
        {content}
        <div className={s.under}>
          {here.map(({ at, button, stock }) => (
            <div key={at} className={s.action}>
              {stock}
              {button}
            </div>
          ))}
        </div>
      </>
    ) : (
      content
    );
  };
  const isWaiting = (words: string) =>
    advances !== undefined && (advancesOf(words) ?? 0) > advances.count;
  const markOf = (words: string) => {
    const needed = advancesOf(words);
    return advances && needed ? (
      <>
        {" "}
        <AdvanceMark needed={needed} advances={advances} />
      </>
    ) : null;
  };
  const blocks = (value: string) => {
    let isUnder = false;
    return parseProse(value).map((block, i) => {
      if (block.kind === "heading") {
        isUnder = isWaiting(block.text);
        const here = placed.get(block.text);
        return here ? (
          <ActionRow key={i} actions={here}>
            <h5 className={s.heading}>
              {block.text}
              {markOf(block.text)}
            </h5>
          </ActionRow>
        ) : (
          <h5 key={i} className={s.heading}>
            {block.text}
            {markOf(block.text)}
          </h5>
        );
      }
      const waiting = isUnder || undefined;
      if (block.kind === "paragraph")
        return placed.has(block.text) ? (
          <div key={i} className={s.paragraph} data-waiting={waiting}>
            {withAction(block.text, rule(block.text))}
          </div>
        ) : (
          <p key={i} className={s.paragraph} data-waiting={waiting}>
            {rule(block.text)}
          </p>
        );
      const items = block.items.map((item, j) => (
        <li key={j} data-waiting={isWaiting(item) || waiting || undefined}>
          {withAction(
            item,
            <>
              {rule(item)}
              {markOf(item)}
            </>,
          )}
        </li>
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
  };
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
