/**
 * Why: the app's number field, replacing Mantine NumberInput. The typed text is kept while the field has focus,
 * so an empty field, "1," or a lone "-" don't jump to 0 mid-typing; `onChange` always gets a number inside
 * min/max. Accepts a decimal comma. Arrow up/down step. Focus selects the value. No wheel changes.
 * Variants:
 * - `default`: a normal form field, optional `label`.
 * - `inline`: looks like the text around it (inherits its type) with a dotted underline on hover; the box is as
 *   wide as the number, so reading and editing occupy the same space.
 * `NumberStepper` is the − value + capsule for values that move in small steps or go below zero (phone number
 * pads have no minus key).
 */
import { Minus, Plus } from "lucide-react";
import {
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
  useId,
  useState,
} from "react";
import s from "./NumberInput.module.css";
import { IconButton } from "./Surface";
import { type Tone, cx, toneVar } from "./styleProps";

type NativeProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange" | "size" | "type" | "min" | "max" | "step"
>;

export type NumberInputProps = NativeProps & {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Decimal places kept; 0 (default) floors to whole numbers. */
  decimals?: number;
  label?: ReactNode;
  variant?: "default" | "inline";
  size?: "sm" | "md";
  className?: string;
  style?: CSSProperties;
};

const limit = (value: number, min: number, max: number, decimals: number) => {
  const factor = 10 ** decimals;
  // Rounding first hides float noise (0.1 + 0.2), then whole-number fields drop the fraction.
  const kept =
    decimals === 0 ? Math.trunc(value) : Math.round(value * factor) / factor;
  return Math.min(max, Math.max(min, kept));
};

export function NumberInput({
  value,
  onChange,
  min = Number.NEGATIVE_INFINITY,
  max = Number.POSITIVE_INFINITY,
  step = 1,
  decimals = 0,
  label,
  variant = "default",
  size = "md",
  id,
  className,
  style,
  onFocus,
  onBlur,
  onKeyDown,
  ...rest
}: NumberInputProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const [draft, setDraft] = useState<string | null>(null);

  const emit = (next: number) => {
    const limited = limit(next, min, max, decimals);
    if (limited !== value) onChange(limited);
    return limited;
  };

  const input = (
    <input
      {...rest}
      id={fieldId}
      type="text"
      inputMode={decimals > 0 ? "decimal" : "numeric"}
      autoComplete="off"
      className={variant === "inline" ? s.inline : s.field}
      data-size={size}
      value={draft ?? String(value)}
      onFocus={(event) => {
        event.currentTarget.select();
        onFocus?.(event);
      }}
      onChange={(event) => {
        const text = event.currentTarget.value;
        if (!/^-?\d*[.,]?\d*$/.test(text)) return;
        setDraft(text);
        emit(Number(text.replace(",", ".")) || 0);
      }}
      onBlur={(event) => {
        setDraft(null);
        onBlur?.(event);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowUp" || event.key === "ArrowDown") {
          event.preventDefault();
          emit(value + (event.key === "ArrowUp" ? step : -step));
          setDraft(null);
        }
        onKeyDown?.(event);
      }}
    />
  );

  if (variant === "inline") return input;
  return (
    <div className={cx(s.root, className)} style={style}>
      {label ? (
        <label className={s.label} htmlFor={fieldId}>
          {label}
        </label>
      ) : null}
      {input}
    </div>
  );
}

export type NumberStepperProps = Pick<
  NumberInputProps,
  "value" | "onChange" | "min" | "max" | "step" | "decimals"
> & {
  /** What the number is; names the field and its two buttons. */
  label: string;
  /** Colour of the number. */
  tone?: Tone;
};

export function NumberStepper({
  value,
  onChange,
  min = Number.NEGATIVE_INFINITY,
  max = Number.POSITIVE_INFINITY,
  step = 1,
  decimals = 0,
  label,
  tone,
}: NumberStepperProps) {
  const nudge = (by: number) => onChange(limit(value + by, min, max, decimals));
  return (
    <div
      className={s.stepper}
      style={tone ? { color: toneVar(tone) } : undefined}
    >
      <IconButton
        size="sm"
        tooltip={null}
        aria-label={`${label}: −${step}`}
        disabled={value <= min}
        onClick={() => nudge(-step)}
      >
        <Minus size={14} />
      </IconButton>
      <NumberInput
        variant="inline"
        aria-label={label}
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        step={step}
        decimals={decimals}
      />
      <IconButton
        size="sm"
        tooltip={null}
        aria-label={`${label}: +${step}`}
        disabled={value >= max}
        onClick={() => nudge(step)}
      >
        <Plus size={14} />
      </IconButton>
    </div>
  );
}
