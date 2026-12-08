/**
 * Why: pick one option out of a handbook list (a starting ability, which weapon comes in the kit) as rows
 * with a radio mark and room for long names and a short note, flowing side by side while they fit.
 * Use in: single-choice picks whose labels are long or many. Short 2–4 option toggles: Segmented.
 */
import { type CSSProperties, type ReactNode, useId } from "react";
import s from "./ChoiceList.module.css";
import { cx } from "./styleProps";

export type ChoiceOption<V extends string> = {
  value: V;
  label: ReactNode;
  /** Muted second line. */
  description?: ReactNode;
  disabled?: boolean;
};

export type ChoiceListProps<V extends string> = {
  /** Unset: nothing picked yet. */
  value: V | undefined;
  onChange: (value: V) => void;
  options: readonly ChoiceOption<V>[];
  "aria-label": string;
  /** Narrowest a row gets; rows sit side by side while they fit (default 200px). */
  minColumnWidth?: number;
  className?: string;
  style?: CSSProperties;
};

export function ChoiceList<V extends string>({
  value,
  onChange,
  options,
  minColumnWidth = 200,
  className,
  style,
  ...aria
}: ChoiceListProps<V>) {
  const name = useId();
  return (
    <div
      role="radiogroup"
      aria-label={aria["aria-label"]}
      className={cx(s.list, className)}
      style={
        { "--choice-min": `${minColumnWidth}px`, ...style } as CSSProperties
      }
    >
      {options.map((option) => (
        <label
          key={option.value}
          className={s.row}
          data-checked={option.value === value || undefined}
          data-disabled={option.disabled || undefined}
        >
          <input
            type="radio"
            className={s.input}
            name={name}
            value={option.value}
            checked={option.value === value}
            disabled={option.disabled}
            onChange={() => onChange(option.value)}
          />
          <span className={s.mark} aria-hidden="true" />
          <span className={s.text}>
            <span className={s.label}>{option.label}</span>
            {option.description ? (
              <span className={s.description}>{option.description}</span>
            ) : null}
          </span>
        </label>
      ))}
    </div>
  );
}
