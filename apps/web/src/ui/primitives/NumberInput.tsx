/**
 * Why: the app's number field. The typed text is kept while the field has focus,
 * so an empty field, "1," or a lone "-" don't jump to 0 mid-typing; `onChange` always gets a number inside
 * min/max. Accepts a decimal comma. Arrow up/down step. Focus selects the value. The wheel changes
 * nothing unless `wheel` is set: only for a field in a small panel, where nobody scrolls past it.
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
  useRef,
  useState,
} from "react";
import { Field } from "./Field";
import s from "./NumberInput.module.css";
import { IconButton } from "./Surface";
import { type Tone, toneVar } from "./styleProps";
import { useWheelStep } from "./useWheelStep";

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
  /** The wheel over the field steps the value. */
  wheel?: boolean;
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
  wheel = false,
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
  const [draft, setDraft] = useState<string | null>(null);

  const emit = (next: number) => {
    const limited = limit(next, min, max, decimals);
    if (limited !== value) onChange(limited);
    return limited;
  };
  const stepBy = (by: 1 | -1) => {
    emit(value + by * step);
    setDraft(null);
  };
  const ref = useRef<HTMLInputElement>(null);
  useWheelStep(ref, stepBy, wheel);

  const input = (fieldId?: string) => (
    <input
      {...rest}
      ref={ref}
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
          stepBy(event.key === "ArrowUp" ? 1 : -1);
        }
        onKeyDown?.(event);
      }}
    />
  );

  if (variant === "inline") return input(id);
  return (
    <Field id={id} label={label} className={className} style={style}>
      {input}
    </Field>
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
