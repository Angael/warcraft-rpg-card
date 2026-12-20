/**
 * Why: how much of the player's turn their actions have taken, as half-turn segments (1 turn = 2 segments;
 * time spent beyond the turn shows as extra segments in the warning tone). Read first: the segments and
 * "0,5 / 1"; a click opens a small editor to correct it in 0,5 steps (an "extra half turn" effect lowers it).
 * The rules reset it when the turn starts.
 * Use in: TurnDock on the player's own turn (`compact`: no visible label, smaller segments).
 * Keep out: what spends the time (useAbilityUse dispatches `useAbility`).
 */
import { turnsText } from "@/components/abilities/abilityUse";
import { NumberStepper, PlainButton, Popover, Text } from "@/ui";
import { MAX_TURNS } from "@wrpg/campaign";
import s from "./TurnTimeMeter.module.css";

const decimal = (n: number) => String(n).replace(".", ",");
const toHalf = (value: number) =>
  Math.min(MAX_TURNS, Math.max(0, Math.round(value * 2) / 2));

export function TurnTimeMeter({
  spent,
  onChange,
  compact = false,
}: {
  /** Turns spent this turn. */
  spent: number;
  onChange: (spent: number) => void;
  /** No visible label and smaller segments, for the dock. */
  compact?: boolean;
}) {
  const halves = Math.round(spent * 2);
  const segments = Math.max(2, halves);
  const over = spent > 1;
  return (
    <Popover
      title="Czas tury"
      width={280}
      aside={turnsText(spent)}
      trigger={
        <PlainButton
          className={s.meter}
          aria-label={`Czas tury: zużyto ${turnsText(spent)} z 1. Zmień`}
          data-over={over || undefined}
          data-compact={compact || undefined}
        >
          {compact ? null : <span className={s.label}>Czas tury</span>}
          <span className={s.segments} aria-hidden>
            {Array.from({ length: segments }, (_, index) => (
              <i
                key={index}
                data-filled={index < halves || undefined}
                data-extra={index >= 2 || undefined}
              />
            ))}
          </span>
          <span className={s.value}>
            {decimal(spent)}
            <small> / 1</small>
          </span>
        </PlainButton>
      }
    >
      <div className={s.editor}>
        <NumberStepper
          label="Zużyty czas tury"
          value={spent}
          onChange={(value) => onChange(toHalf(value))}
          min={0}
          max={MAX_TURNS}
          step={0.5}
          decimals={1}
        />
        <Text size="xs" color="muted">
          Użycie zdolności i akcji dolicza się samo. Masz dodatkowe 0,5 tury w
          tej turze? Zmniejsz o 0,5.
        </Text>
      </div>
    </Popover>
  );
}
