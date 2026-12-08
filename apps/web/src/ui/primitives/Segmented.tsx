/**
 * Why: pick one of a few short, mutually exclusive options (a view filter, active/passive, kit on/off) as
 * one joined control with a raised thumb on the picked part, instead of a row of loose pills.
 * Use in: 2–4 short options that apply at once. Longer or more options: ChoiceList. A setting that is
 * just on/off: Switch.
 */
import { type CSSProperties, type ReactNode, useId } from "react";
import s from "./Segmented.module.css";
import { cx } from "./styleProps";

export type SegmentedOption<V extends string> = {
  value: V;
  label: ReactNode;
  /** A small trailing number (e.g. how many entries this filter shows). */
  count?: ReactNode;
  disabled?: boolean;
};

export type SegmentedProps<V extends string> = {
  value: V;
  onChange: (value: V) => void;
  options: readonly SegmentedOption<V>[];
  "aria-label": string;
  size?: "sm" | "md";
  /** Stretch to the parent's width, parts sharing it equally. */
  fullWidth?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function Segmented<V extends string>({
  value,
  onChange,
  options,
  size = "md",
  fullWidth,
  className,
  style,
  ...aria
}: SegmentedProps<V>) {
  const name = useId();
  return (
    <div
      role="radiogroup"
      aria-label={aria["aria-label"]}
      className={cx(s.track, s[`size-${size}`], fullWidth && s.full, className)}
      style={style}
    >
      {options.map((option) => (
        <label
          key={option.value}
          className={s.part}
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
          <span className={s.label}>{option.label}</span>
          {option.count !== undefined ? (
            <span className={s.count}>{option.count}</span>
          ) : null}
        </label>
      ))}
    </div>
  );
}
