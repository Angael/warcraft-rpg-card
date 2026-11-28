/**
 * Why: Szaleństwo points with handbook milestones (p. 495): Mania at 33, 2 Manie / choroba psychiczna at 66,
 * Próg Obłędu at 100 (base), plus an extra d100 on madness tests per full 50 points. Display-only hints; no rules
 * are enforced here.
 * Use in: the "Szaleństwo i Obłęd" tile: `MadnessField` (compact stepper) sits in the tile header so the value is
 * editable while collapsed, `MadnessMeter` (bar + milestones + penalties) in the body.
 */
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { Badge, IconButton, Text, Tooltip } from "@/ui";
import { Minus, Plus } from "lucide-react";
import s from "./MadnessInput.module.css";

const BASE_INSANITY_THRESHOLD = 100;

const MILESTONES = [
  { value: 33, label: "Mania" },
  { value: 66, label: "2 Manie / choroba" },
  { value: BASE_INSANITY_THRESHOLD, label: "Próg Obłędu" },
] as const;

type MadnessTone = "success" | "warning" | "accent" | "danger";

function madnessTone(value: number): MadnessTone {
  if (value >= BASE_INSANITY_THRESHOLD) return "danger";
  if (value >= 66) return "accent";
  if (value >= 33) return "warning";
  return "success";
}

const clampPoints = (next: number) => Math.max(0, Math.floor(next || 0));

interface MadnessProps {
  value: number;
  onChange: (value: number) => void;
}

/** − [value] + stepper for the tile header. */
export function MadnessField({ value, onChange }: MadnessProps) {
  return (
    <div className={s.field} data-tone={madnessTone(value)}>
      <IconButton
        variant="subtle"
        tone="neutral"
        size="sm"
        tooltip="−1 Szaleństwa"
        disabled={value <= 0}
        onClick={() => onChange(clampPoints(value - 1))}
      >
        <Minus size={14} />
      </IconButton>
      <Tooltip label={GAME_TOOLTIPS.szalenstwo} width={460}>
        <input
          className={s.input}
          type="number"
          inputMode="numeric"
          min={0}
          step={1}
          aria-label="Szaleństwo"
          value={value}
          onChange={(e) => onChange(clampPoints(Number(e.currentTarget.value)))}
          onFocus={(e) => e.currentTarget.select()}
        />
      </Tooltip>
      <IconButton
        variant="subtle"
        tone="neutral"
        size="sm"
        tooltip="+1 Szaleństwa"
        onClick={() => onChange(clampPoints(value + 1))}
      >
        <Plus size={14} />
      </IconButton>
    </div>
  );
}

/** Milestone bar plus the active penalties (Obłęd, extra d100). */
export function MadnessMeter({ value }: Pick<MadnessProps, "value">) {
  const extraDice = Math.floor(value / 50);
  const overThreshold = value - BASE_INSANITY_THRESHOLD;
  const fill = Math.min(value / BASE_INSANITY_THRESHOLD, 1) * 100;
  const tone = madnessTone(value);

  return (
    <div className={s.meter} data-tone={tone}>
      <div className={s.bar}>
        <div className={s.barFill} style={{ width: `${fill}%` }} />
        {MILESTONES.slice(0, 2).map((m) => (
          <div
            key={m.value}
            className={s.tick}
            style={{ left: `${m.value}%` }}
          />
        ))}
      </div>
      <div className={s.labels}>
        {MILESTONES.map((m) => (
          <Text
            key={m.value}
            as="span"
            size="xs"
            color={value >= m.value ? tone : "muted"}
            className={s.label}
            data-end={m.value === BASE_INSANITY_THRESHOLD || undefined}
            style={{ left: `${m.value}%` }}
          >
            {m.value} · {m.label}
          </Text>
        ))}
      </div>
      {overThreshold >= 0 || extraDice > 0 ? (
        <div className={s.badges}>
          {overThreshold >= 0 ? (
            <Badge tone="danger" variant="light">
              Obłęd: −{5 + overThreshold}% do akcji
            </Badge>
          ) : null}
          {extraDice > 0 ? (
            <Badge tone="magic" variant="light">
              +{extraDice}× d100 w teście
            </Badge>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
