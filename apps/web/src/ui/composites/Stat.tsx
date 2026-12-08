/**
 * Why: the "label + big value" block that every sheet screen had its own card for (battle metrics,
 * characteristic cards, summary counters). One look, three layouts:
 * - `stack` (default): small caps label over the value, optional IconMark on the left.
 * - `split`: label left, value right (compact key/value cards like characteristics).
 * - `center`: value over label, centred (scale/legend cells).
 * `hint` puts a Tooltip on the label (help cursor), for rules explanations.
 * Use in: read-only numbers. Editable values use inputs; a header counter or a ruled row of facts is Readout / FactStrip.
 */
import type { CSSProperties, ReactNode } from "react";
import { IconMark, Text, type Tone, Tooltip, cx } from "../primitives";
import s from "./Stat.module.css";

export type StatProps = {
  label: ReactNode;
  value: ReactNode;
  icon?: ReactNode;
  /** Tints the icon (and the frame, subtly). */
  tone?: Tone;
  hint?: ReactNode;
  layout?: "stack" | "split" | "center";
  /** Value size: sm 0.95rem · md 1.1rem · lg 1.5rem. */
  size?: "sm" | "md" | "lg";
  /** Draw the inset frame (default). `false` when the Stat already sits in a framed cell. */
  framed?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function Stat({
  label,
  value,
  icon,
  tone,
  hint,
  layout = "stack",
  size = "md",
  framed = true,
  className,
  style,
}: StatProps) {
  const labelNode = (
    <Text
      as="span"
      size="xs"
      weight="bold"
      uppercase
      className={cx(s.label, hint ? s.hinted : undefined)}
      tabIndex={hint ? 0 : undefined}
    >
      {label}
    </Text>
  );
  return (
    <div
      className={cx(
        s.stat,
        s[layout],
        s[`size-${size}`],
        framed && s.framed,
        tone && s.toned,
        className,
      )}
      style={
        tone
          ? ({
              "--stat-tone": `var(--tone-${tone})`,
              ...style,
            } as CSSProperties)
          : style
      }
    >
      {icon ? (
        <IconMark tone={tone ?? "neutral"} shape="circle" size="md">
          {icon}
        </IconMark>
      ) : null}
      <div className={s.body}>
        {hint ? (
          <Tooltip label={hint} width={420}>
            {labelNode}
          </Tooltip>
        ) : (
          labelNode
        )}
        <span className={s.value}>{value}</span>
      </div>
    </div>
  );
}
