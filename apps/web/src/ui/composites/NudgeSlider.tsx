/**
 * Why: a pool meter you *nudge*, not a slider you *set*. At the table a player thinks "I took 7 damage", so the
 * first touch is an anchor and dragging left/right subtracts/adds from where the value was, wherever the
 * finger landed. The bar previews the change while dragging (a ghost chunk for a loss, a pale chunk for a
 * gain) and a floating "−7" chip follows the fill edge; nothing is committed until release. A plain tap/click
 * opens a dialog to type an exact value; −/+ buttons step by one (hold to repeat) and keep the chip visible
 * for a moment so a burst of taps adds up visibly.
 * Direction: right = more, on touch and mouse alike. The fill grows left→right, so its edge moves with the
 * finger; "natural scrolling" inversion is about moving content, which this is not.
 * `compact` is the bar alone, for rows of many pools. Without `onChange` the bar is only read.
 * Use in: current/max pools (health, energy, stamina, custom resources).
 * Keep out: settings-style ranges where the absolute position is the point (use a native range input).
 */
import { Minus, Plus } from "lucide-react";
import {
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { Dialog } from "../primitives/Dialog";
import { Group, Stack } from "../primitives/Layout";
import { Button, IconButton } from "../primitives/Surface";
import { Text } from "../primitives/Text";
import { TextInput } from "../primitives/TextInput";
import { Tooltip, type TooltipBodyProps } from "../primitives/Tooltip";
import { type Tone, cx, toneVar } from "../primitives/styleProps";
import s from "./NudgeSlider.module.css";

export type NudgeSliderProps = {
  value: number;
  max: number;
  /** Lowest value the bar can reach (default 0). Below zero the bar is empty. */
  min?: number;
  tone?: Tone;
  /** A CSS colour for the value shown, also while it is dragged. Instead of `tone` on the bar itself. */
  colorAt?: (value: number) => string;
  /** Header label (any node, e.g. a tooltip-wrapped Text). */
  label?: ReactNode;
  /** Decorative icon at the left end of the bar (about 16px). */
  icon?: ReactNode;
  /** Plain-text name for the slider, the buttons and the dialog title. */
  name: string;
  /** Absent = a meter to read. */
  onChange?: (value: number) => void;
  /** A click or Enter on the bar, instead of the built-in dialog. */
  onTap?: () => void;
  /** No −/+ buttons, and the icon stands next to the number. */
  compact?: boolean;
  /** What the pool is, shown on hover and keyboard focus. Out of the way while the value changes. */
  hint?: TooltipBodyProps;
  className?: string;
  style?: CSSProperties;
};

/** Movement (px) before a press becomes a drag; below it, release = tap. */
const TAP_SLOP = 6;
/** Shortest finger travel per unit, so big pools stay controllable (mouse is more precise than a thumb). */
const MIN_PX_PER_UNIT = { mouse: 8, touch: 14 } as const;
/** How long the delta chip lingers after the last change. */
const LINGER_MS = 1400;
const HOLD_DELAY_MS = 420;
const HOLD_REPEAT_MS = 90;
const QUICK_STEPS = [-10, -5, -1, 1, 5, 10];

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));
const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "±0");

type Drag = {
  pointerId: number;
  startX: number;
  lastX: number;
  /** Fractional units moved, clamped so reversing at a limit reacts at once. */
  units: number;
  pxPerUnit: number;
  dragging: boolean;
  touch: boolean;
  /** Last previewed value, to buzz once per unit on touch. */
  shown: number;
};

export function NudgeSlider({
  value,
  max,
  min = 0,
  tone = "accent",
  colorAt,
  label,
  icon,
  name,
  onChange,
  onTap,
  compact = false,
  hint,
  className,
  style,
}: NudgeSliderProps) {
  const lo = Math.floor(min);
  const hi = Math.max(lo + 1, Math.floor(max));
  const current = clamp(Math.floor(value), lo, hi);

  /** Value the current gesture/burst started from; null = idle (no chip, no ghost). */
  const [base, setBase] = useState<number | null>(null);
  /** Uncommitted value while dragging. */
  const [preview, setPreview] = useState<number | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  /** The focus that comes back from a dialog must not show the hint. */
  const skipHint = useRef(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const lingerTimer = useRef<number | undefined>(undefined);
  const holdTimer = useRef<number | undefined>(undefined);
  const heldRepeat = useRef(false);
  // Latest value for the hold-repeat interval, which outlives renders.
  const currentRef = useRef(current);
  currentRef.current = current;

  useEffect(
    () => () => {
      window.clearTimeout(lingerTimer.current);
      window.clearTimeout(holdTimer.current);
    },
    [],
  );

  const shown = preview ?? current;
  const delta = base === null ? 0 : shown - base;

  const tap = () => {
    skipHint.current = true;
    setHintOpen(false);
    if (onTap) onTap();
    else setDialogOpen(true);
  };
  const changeHint = (open: boolean) => {
    if (open && (drag.current || base !== null || skipHint.current)) {
      skipHint.current = false;
      return;
    }
    setHintOpen(open);
  };

  const startBurst = () => {
    window.clearTimeout(lingerTimer.current);
    const from = currentRef.current;
    setBase((b) => b ?? from);
  };
  const endBurstSoon = () => {
    window.clearTimeout(lingerTimer.current);
    lingerTimer.current = window.setTimeout(() => setBase(null), LINGER_MS);
  };

  /** Commit a relative step (buttons, keys). */
  const step = (by: number) => {
    const next = clamp(currentRef.current + by, lo, hi);
    startBurst();
    setHintOpen(false);
    if (next !== currentRef.current) {
      currentRef.current = next;
      onChange?.(next);
    }
    endBurstSoon();
  };

  /* ---------- drag on the bar ---------- */

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || drag.current) return;
    const width = trackRef.current?.getBoundingClientRect().width ?? 200;
    const touch = event.pointerType !== "mouse";
    setHintOpen(false);
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      units: 0,
      pxPerUnit: Math.max(
        touch ? MIN_PX_PER_UNIT.touch : MIN_PX_PER_UNIT.mouse,
        width / (hi - Math.max(lo, 0)),
      ),
      dragging: false,
      touch,
      shown: current,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.pointerId !== event.pointerId) return;
    if (!d.dragging) {
      if (Math.abs(event.clientX - d.startX) < TAP_SLOP) return;
      d.dragging = true;
      d.lastX = event.clientX;
      window.clearTimeout(lingerTimer.current);
      setBase(current);
      setPreview(current);
      return;
    }
    d.units = clamp(
      d.units + (event.clientX - d.lastX) / d.pxPerUnit,
      lo - current,
      hi - current,
    );
    d.lastX = event.clientX;
    const next = current + Math.round(d.units);
    if (next === d.shown) return;
    d.shown = next;
    if (d.touch) navigator.vibrate?.(3);
    setPreview(next);
  };

  const finishDrag = (event: PointerEvent<HTMLDivElement>, commit: boolean) => {
    const d = drag.current;
    if (!d || d.pointerId !== event.pointerId) return;
    drag.current = null;
    if (!d.dragging) {
      if (commit) tap();
      return;
    }
    const next = current + Math.round(d.units);
    setPreview(null);
    if (commit && next !== current) onChange?.(next);
    if (commit) endBurstSoon();
    else setBase(null);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (drag.current?.dragging && event.key === "Escape") {
      // Cancel the drag: forget it and let pointerup see nothing.
      drag.current = null;
      setPreview(null);
      setBase(null);
      return;
    }
    const steps: Record<string, number> = {
      ArrowLeft: -1,
      ArrowDown: -1,
      ArrowRight: 1,
      ArrowUp: 1,
      PageDown: -5,
      PageUp: 5,
      Home: lo - current,
      End: hi - current,
    };
    if (event.key in steps) {
      event.preventDefault();
      step(steps[event.key]);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      tap();
    }
  };

  /* ---------- −/+ with hold-to-repeat ---------- */

  const stopHold = () => window.clearTimeout(holdTimer.current);
  const startHold = (by: number) => {
    stopHold();
    heldRepeat.current = false;
    const tick = () => {
      heldRepeat.current = true;
      step(by);
      holdTimer.current = window.setTimeout(tick, HOLD_REPEAT_MS);
    };
    holdTimer.current = window.setTimeout(tick, HOLD_DELAY_MS);
  };
  const nudgeButton = (by: 1 | -1) => (
    <IconButton
      size="lg"
      variant="light"
      tone={tone}
      tooltip={null}
      aria-label={`${name} ${by > 0 ? "+1" : "−1"}`}
      className={s.nudge}
      disabled={by < 0 ? current <= lo : current >= hi}
      onPointerDown={(event) => {
        if (event.button === 0) startHold(by);
      }}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onPointerCancel={stopHold}
      onContextMenu={(event) => event.preventDefault()}
      onClick={() => {
        // A hold already applied its steps; the click that ends it must not add one more.
        if (heldRepeat.current) heldRepeat.current = false;
        else step(by);
      }}
    >
      {by > 0 ? <Plus size={16} /> : <Minus size={16} />}
    </IconButton>
  );

  const active = base !== null;
  const dragging = preview !== null;
  const face = (
    <>
      <Gauge lo={lo} hi={hi} base={base} shown={shown} icon={icon} />
      {active ? (
        <span
          key={base}
          className={cx(s.chip, delta > 0 && s.up, delta < 0 && s.down)}
          style={
            { "--edge": `${fillPercent(shown, lo, hi)}%` } as CSSProperties
          }
          aria-live="polite"
        >
          {signed(delta)}
        </span>
      ) : null}
    </>
  );
  const track = onChange ? (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={name}
      aria-valuemin={lo}
      aria-valuemax={hi}
      aria-valuenow={shown}
      aria-valuetext={`${shown} z ${hi}`}
      className={s.track}
      data-dragging={dragging || undefined}
      onPointerEnter={() => {
        skipHint.current = false;
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(event) => finishDrag(event, true)}
      onPointerCancel={(event) => finishDrag(event, false)}
      onKeyDown={onKeyDown}
    >
      {face}
    </div>
  ) : (
    <div
      role="meter"
      tabIndex={hint ? 0 : undefined}
      aria-label={name}
      aria-valuemin={lo}
      aria-valuemax={hi}
      aria-valuenow={shown}
      aria-valuetext={`${shown} z ${hi}`}
      className={cx(s.track, s.readOnly)}
    >
      {face}
    </div>
  );

  return (
    <div
      className={cx(s.root, compact && s.compact, className)}
      style={
        {
          "--nudge-tone": colorAt ? colorAt(shown) : toneVar(tone),
          ...style,
        } as CSSProperties
      }
    >
      {label ? <div className={s.label}>{label}</div> : null}
      <div className={s.row}>
        {onChange && !compact ? nudgeButton(-1) : null}
        {hint ? (
          <Tooltip
            {...hint}
            interactive={false}
            open={hintOpen}
            onOpenChange={changeHint}
          >
            {track}
          </Tooltip>
        ) : (
          track
        )}
        {onChange && !compact ? nudgeButton(1) : null}
      </div>

      <ValueDialog
        opened={dialogOpen}
        name={name}
        value={current}
        min={lo}
        max={hi}
        tone={tone}
        onClose={() => setDialogOpen(false)}
        onSave={(next) => {
          setDialogOpen(false);
          if (next === current) return;
          startBurst();
          onChange?.(next);
          endBurstSoon();
        }}
      />
    </div>
  );
}

/* ---------- the bar's face: fill, change ghost, value ---------- */

/** How much of the bar is filled, counted from zero also when the value goes below it. */
const fillPercent = (value: number, lo: number, hi: number) => {
  const zero = Math.max(lo, 0);
  return (Math.max(0, value - zero) / Math.max(1, hi - zero)) * 100;
};

function Gauge({
  lo,
  hi,
  base,
  shown,
  icon,
}: {
  lo: number;
  hi: number;
  /** Value before the change in progress; null = no change shown. */
  base: number | null;
  shown: number;
  icon?: ReactNode;
}) {
  const pct = (v: number) => fillPercent(v, lo, hi);
  const from = base === null ? shown : Math.min(base, shown);
  const to = base === null ? shown : Math.max(base, shown);
  const text = (
    <>
      {icon ? <span className={s.icon}>{icon}</span> : null}
      {shown}
      <span className={s.max}>
        {"\u2009/\u2009"}
        {hi}
      </span>
    </>
  );
  return (
    <div className={s.clip}>
      <div className={s.fill} style={{ width: `${pct(from)}%` }} />
      {to > from ? (
        <div
          className={cx(s.ghost, shown < (base ?? shown) ? s.loss : s.gain)}
          style={{ left: `${pct(from)}%`, width: `${pct(to) - pct(from)}%` }}
        />
      ) : null}
      <span className={s.value} aria-hidden>
        {text}
      </span>
      {/* Same icon and text in light ink, clipped to the solid fill so it reads on both sides of the edge. */}
      <span
        className={cx(s.value, s.valueOnFill)}
        style={{ clipPath: `inset(0 ${100 - pct(from)}% 0 0)` }}
        aria-hidden
      >
        {text}
      </span>
    </div>
  );
}

/* ---------- exact-value dialog ---------- */

type ValueDialogProps = {
  opened: boolean;
  name: string;
  value: number;
  min: number;
  max: number;
  tone: Tone;
  onClose: () => void;
  onSave: (value: number) => void;
};

function ValueDialog({ opened, ...props }: ValueDialogProps) {
  // Mounted only while open, so the draft always starts from the live value.
  if (!opened) return null;
  return <ValueDialogBody {...props} />;
}

function ValueDialogBody({
  name,
  value,
  min,
  max,
  tone,
  onClose,
  onSave,
}: Omit<ValueDialogProps, "opened">) {
  const [draft, setDraft] = useState(String(value));
  const parsed = Number.parseInt(draft, 10);
  const next = Number.isFinite(parsed) ? clamp(parsed, min, max) : value;
  const delta = next - value;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSave(next);
  };

  return (
    <Dialog opened onClose={onClose} title={name} size="sm">
      <form
        onSubmit={submit}
        style={{ "--nudge-tone": toneVar(tone) } as CSSProperties}
      >
        <Stack gap="md">
          <div className={s.dialogValue}>
            <TextInput
              aria-label={`${name}: nowa wartość`}
              type="number"
              inputMode="numeric"
              min={min}
              max={max}
              step={1}
              value={draft}
              autoFocus
              onFocus={(event) => event.currentTarget.select()}
              onChange={(event) => setDraft(event.currentTarget.value)}
              className={s.dialogInput}
              rightSection={<span className={s.dialogMax}>/ {max}</span>}
            />
            <Text
              size="sm"
              weight="bold"
              color={delta > 0 ? "success" : delta < 0 ? "danger" : "faint"}
              className={s.dialogDelta}
              aria-live="polite"
            >
              {delta === 0 ? "bez zmian" : `${signed(delta)} (było ${value})`}
            </Text>
          </div>
          <div className={cx(s.track, s.preview)} aria-hidden>
            <Gauge lo={min} hi={max} base={value} shown={next} />
          </div>
          <div className={s.quick}>
            {QUICK_STEPS.map((by) => (
              <Button
                key={by}
                size="compact-sm"
                variant="default"
                onClick={() => setDraft(String(clamp(next + by, min, max)))}
              >
                {signed(by)}
              </Button>
            ))}
          </div>
          <Group justify="space-between" gap="sm">
            <Group gap={6}>
              <Button
                size="compact-sm"
                variant="subtle"
                tone="neutral"
                onClick={() => setDraft(String(min))}
              >
                Min
              </Button>
              <Button
                size="compact-sm"
                variant="subtle"
                tone="neutral"
                onClick={() => setDraft(String(max))}
              >
                Pełne
              </Button>
            </Group>
            <Group gap="sm">
              <Button variant="default" onClick={onClose}>
                Anuluj
              </Button>
              <Button type="submit">Zapisz</Button>
            </Group>
          </Group>
        </Stack>
      </form>
    </Dialog>
  );
}
