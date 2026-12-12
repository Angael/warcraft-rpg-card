/**
 * Why: Szaleństwo points with handbook milestones (p. 495): Mania at 33, 2 Manie / choroba psychiczna at 66,
 * Próg Obłędu at 100 (base; grants raise it, `threshold`), plus an extra d100 on madness tests per full 50 points. Display-only hints; no rules
 * are enforced here.
 * Use in: the "Szaleństwo i Obłęd" tile: `MadnessField` (compact stepper) sits in the tile header so the value is
 * editable while collapsed, `MadnessMeter` (bar + milestones + penalties) in the body.
 */
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { Badge, NumberStepper, Text, Tooltip } from "@/ui";
import s from "./MadnessInput.module.css";

import { BASE_INSANITY_THRESHOLD } from "@/domain/character/combatSummary";

const milestones = (threshold: number) =>
  [
    { value: 33, label: "Mania", short: "Mania" },
    { value: 66, label: "2 Manie / choroba", short: "2 Manie" },
    { value: threshold, label: "Próg Obłędu", short: "Obłęd" },
  ] as const;

type MadnessTone = "success" | "warning" | "accent" | "danger";

function madnessTone(
  value: number,
  threshold = BASE_INSANITY_THRESHOLD,
): MadnessTone {
  if (value >= threshold) return "danger";
  if (value >= 66) return "accent";
  if (value >= 33) return "warning";
  return "success";
}

interface MadnessProps {
  value: number;
  onChange: (value: number) => void;
  /** Próg Obłędu of this character (100 + grants). */
  threshold?: number;
}

/** − value + stepper for the tile header; the number takes the colour of its milestone. */
export function MadnessField({ value, onChange, threshold }: MadnessProps) {
  return (
    <Tooltip label={GAME_TOOLTIPS.szalenstwo} width={460}>
      <span>
        <NumberStepper
          label="Szaleństwo"
          min={0}
          value={value}
          onChange={onChange}
          tone={madnessTone(value, threshold)}
        />
      </span>
    </Tooltip>
  );
}

/** Milestone bar plus the active penalties (Obłęd, extra d100). */
export function MadnessMeter({
  value,
  threshold = BASE_INSANITY_THRESHOLD,
}: Pick<MadnessProps, "value" | "threshold">) {
  const extraDice = Math.floor(value / 50);
  const overThreshold = value - threshold;
  const fill = Math.min(value / threshold, 1) * 100;
  const tone = madnessTone(value, threshold);
  const marks = milestones(threshold);
  const at = (mark: number) => `${(mark / threshold) * 100}%`;

  return (
    <div className={s.meter} data-tone={tone}>
      <div className={s.bar}>
        <div className={s.barFill} style={{ width: `${fill}%` }} />
        {marks.slice(0, 2).map((m) => (
          <div key={m.value} className={s.tick} style={{ left: at(m.value) }} />
        ))}
      </div>
      <div className={s.labels}>
        {marks.map((m) => (
          <Text
            key={m.value}
            as="span"
            size="xs"
            color={value >= m.value ? tone : "muted"}
            className={s.label}
            data-end={m.value === threshold || undefined}
            style={{ left: at(m.value) }}
          >
            {m.value} · <span className={s.long}>{m.label}</span>
            <span className={s.short}>{m.short}</span>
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
