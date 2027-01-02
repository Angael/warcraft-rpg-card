/**
 * Why: "time passes" in one small panel on a player's own sheet, renewed in place: how long (quick picks for what happens at a
 * table and an exact amount), a new day or session, and what will renew (`gainsOf`); then one button applies it.
 * Use in: the sheet's resources (with localTime › passTimeOnSheet). `TimePassedForm` is the body alone, for stories.
 * Keep out: the GM's panel for the whole party (PassTime), the rules of what renews (packages/campaign › timePassedValues) and the
 * moment it shows (renewal*).
 */
import { useSubmit } from "@/lib/useSubmit";
import { Button, NumberInput, Popover, Segmented, Switch, Text } from "@/ui";
import type { Placement } from "@floating-ui/react";
import { type Elapsed, MAX_TIME_MINUTES } from "@wrpg/campaign";
import { Hourglass, Sunrise } from "lucide-react";
import { type FormEvent, type ReactElement, useState } from "react";
import { type TimeGain, TimeGains } from "./TimeGains";
import s from "./TimePassed.module.css";
import { elapsedTitle, formatDuration } from "./renewal";

type Unit = "min" | "h" | "day";
const UNIT_MINUTES: Record<Unit, number> = { min: 1, h: 60, day: 24 * 60 };
type Preset = "rest" | "hour" | "march" | "night";

const PRESETS: Record<Preset, { label: string } & Elapsed> = {
  rest: { label: "10 min", minutes: 10, newDay: false },
  hour: { label: "1 godz.", minutes: 60, newDay: false },
  march: { label: "4 godz.", minutes: 240, newDay: false },
  night: { label: "Noc", minutes: 480, newDay: true },
};

export function TimePassedForm({
  onPass,
  gainsOf,
  sending = false,
  error,
}: {
  onPass: (elapsed: Elapsed) => void;
  /** What so much time gives back by the rules. */
  gainsOf?: (elapsed: Elapsed) => readonly TimeGain[];
  sending?: boolean;
  error?: string | null;
}) {
  const [amount, setAmount] = useState(1);
  const [unit, setUnit] = useState<Unit>("h");
  const [newDay, setNewDay] = useState(false);
  const [newSession, setNewSession] = useState(false);

  const minutes = Math.min(
    MAX_TIME_MINUTES,
    Math.max(0, amount) * UNIT_MINUTES[unit],
  );
  const elapsed: Elapsed = {
    minutes,
    newDay,
    ...(newSession ? { newSession: true } : {}),
  };
  const isNothing = minutes < 1 && !newDay && !newSession;

  const presets = Object.keys(PRESETS) as Preset[];
  const preset =
    presets.find(
      (key) =>
        PRESETS[key].minutes === minutes && PRESETS[key].newDay === newDay,
    ) ?? "custom";
  const pick = (key: Preset) => {
    const chosen = PRESETS[key].minutes;
    const inHours = chosen % 60 === 0;
    setUnit(inHours ? "h" : "min");
    setAmount(inHours ? chosen / 60 : chosen);
    setNewDay(PRESETS[key].newDay);
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!isNothing && !sending) onPass(elapsed);
  };

  return (
    <form className={s.form} onSubmit={submit}>
      <Segmented<Preset | "custom">
        aria-label="Szybki wybór"
        fullWidth
        size="sm"
        value={preset}
        onChange={(key) => {
          if (key !== "custom") pick(key);
        }}
        options={presets.map((key) => ({
          value: key,
          label: PRESETS[key].label,
        }))}
      />
      <div className={s.exact}>
        <NumberInput
          aria-label="Ile czasu"
          className={s.amount}
          wheel
          value={amount}
          min={0}
          max={MAX_TIME_MINUTES / UNIT_MINUTES[unit]}
          onChange={(value) => setAmount(Math.max(0, Math.floor(value || 0)))}
        />
        <Segmented<Unit>
          aria-label="Jednostka"
          size="sm"
          value={unit}
          onChange={(next) => {
            setUnit(next);
            // Whole days bring a new one; one can still say otherwise.
            if (next === "day" || unit === "day") setNewDay(next === "day");
            setAmount(Math.min(amount, MAX_TIME_MINUTES / UNIT_MINUTES[next]));
          }}
          options={[
            { value: "min", label: "minut" },
            { value: "h", label: "godzin" },
            { value: "day", label: "dni" },
          ]}
        />
      </div>
      {gainsOf ? <TimeGains gains={gainsOf(elapsed)} /> : null}
      <Switch
        label="Nowy dzień"
        checked={newDay}
        onChange={(event) => setNewDay(event.currentTarget.checked)}
      />
      <Switch
        label="Nowa sesja"
        checked={newSession}
        onChange={(event) => setNewSession(event.currentTarget.checked)}
      />
      {error ? (
        <Text size="sm" color="danger">
          {error}
        </Text>
      ) : null}
      <Button
        type="submit"
        fullWidth
        loading={sending}
        disabled={isNothing}
        leftSection={newDay ? <Sunrise size={16} /> : <Hourglass size={16} />}
      >
        {isNothing
          ? "Mija 0 min"
          : elapsedTitle(elapsed, `Mija ${formatDuration(minutes)}`)}
      </Button>
    </form>
  );
}

type PanelProps = {
  onPass: (elapsed: Elapsed) => boolean | Promise<boolean>;
  gainsOf?: (elapsed: Elapsed) => readonly TimeGain[];
};

/** The form in a popover on `trigger`; it closes once `onPass` settles true. */
export function TimePassedPopover({
  trigger,
  placement,
  ...panel
}: PanelProps & {
  trigger: ReactElement;
  /** Beside the resources (`right-start`), so the bars it renews stay in sight. */
  placement?: Placement;
}) {
  return (
    <Popover
      trigger={trigger}
      title="Upływ czasu"
      width={380}
      placement={placement}
    >
      {(close) => <TimePassedBody {...panel} close={close} />}
    </Popover>
  );
}

function TimePassedBody({
  onPass,
  gainsOf,
  close,
}: PanelProps & { close: () => void }) {
  const { sending, error, submit } = useSubmit();
  const pass = async (elapsed: Elapsed) => {
    if (await submit(() => onPass(elapsed), "Nie udało się. Spróbuj ponownie."))
      close();
  };
  return (
    <TimePassedForm
      onPass={(elapsed) => void pass(elapsed)}
      sending={sending}
      error={error}
      gainsOf={gainsOf}
    />
  );
}
