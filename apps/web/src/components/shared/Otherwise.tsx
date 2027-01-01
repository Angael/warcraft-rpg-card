/**
 * Why: some numbers are different "w locie", "w ukryciu" or against some enemies, and the sheet shows the usual one. A
 * blue asterisk says so beside the number, and its tooltip lists what the number is then. There is nothing to switch.
 * Use in: DerivedStatsTile, AttackTile, SkillList, AbilityCard, AbilityDetail.
 * Keep out: the numbers (domain/engine/situational.ts).
 */
import type { Otherwise } from "@/domain/engine/situational";
import type { ReactNode } from "react";
import s from "./Otherwise.module.css";

export type OtherwiseLine = Omit<Otherwise, "value"> & { value: ReactNode };

export function OtherwiseMark({
  lines,
}: { lines: readonly OtherwiseLine[] | undefined }) {
  return lines?.length ? (
    <span
      role="img"
      className={s.mark}
      aria-label="inaczej w niektórych sytuacjach"
    >
      *
    </span>
  ) : null;
}

/** The lines of the asterisk, under whatever else the tooltip says. */
export function OtherwiseLines({
  lines,
}: { lines: readonly OtherwiseLine[] | undefined }) {
  return lines?.length ? (
    <dl className={s.lines}>
      {lines.map(({ label, value, from }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {value}
            {from ? <small>{from}</small> : null}
          </dd>
        </div>
      ))}
    </dl>
  ) : null;
}
