/**
 * Why: "time passes" in one small panel, for the GM (the whole party, through the API) and for a player on their
 * own sheet (renewed in place). First how to say it: how long (quick picks for what happens at a table and an exact amount), or
 * until which hour; then one button applies it. It shows now and then, and what will renew (`gainsOf`). The hour it will be
 * is a field: writing it there means "until".
 * Use in: the GM's campaign page (`TimePassedPopover` + campaignStore › passCampaignTime) and the sheet's
 * resources (with localTime › passTimeOnSheet). `TimePassedForm` is the body alone, for stories.
 * With the campaign's clock on (`world`) hours can be chosen, a night lasts at least to dawn, and a new day comes by itself at
 * dawn. "Bez regeneracji zasobów" only moves the date and the hour (`onMove`), also back: that is how the GM corrects them.
 * Keep out: the rules of what renews (packages/campaign › timePassedValues) and the moment it shows (renewal*).
 */
import { useSubmit } from "@/lib/useSubmit";
import {
  Button,
  ClockInput,
  NumberInput,
  PlainButton,
  Popover,
  Segmented,
  Stack,
  Switch,
  Text,
} from "@/ui";
import type { Placement } from "@floating-ui/react";
import {
  type CampaignWorld,
  type Elapsed,
  MAX_TIME_MINUTES,
  hasFeature,
  minutesUntil,
  nightMinutes,
  reachesDawn,
  weekdayOf,
  worldAfter,
} from "@wrpg/campaign";
import { ArrowRight, Hourglass, Sunrise, Sunset } from "lucide-react";
import { type FormEvent, type ReactElement, useId, useState } from "react";
import { Link } from "react-router";
import { PartOfDayIcon } from "../world/components/WorldIcons";
import {
  PARTS_OF_DAY,
  type PartOfDay,
  WEEKDAYS_SHORT,
  clockOf,
  dayAndMonth,
  partOfDay,
  weekday,
} from "../world/worldText";
import { type TimeGain, TimeGains } from "./TimeGains";
import s from "./TimePassed.module.css";
import { elapsedTitle, formatDuration } from "./renewal";
import {
  type TimeMode,
  readTimeMode,
  saveTimeMode,
} from "./timeModePreference";

type Unit = "min" | "h" | "day";
const UNIT_MINUTES: Record<Unit, number> = { min: 1, h: 60, day: 24 * 60 };
type Preset = "rest" | "hour" | "march" | "night";

type Moment = Pick<CampaignWorld, "day" | "minute">;

/** The campaign's moment now and after the time that passes: "20:30 → 21:30", with how long that is under the arrow. The second hour can be written. */
function Moves({
  world,
  after,
  minutes,
  onHour,
}: {
  world: CampaignWorld;
  after: Moment;
  onHour: (minute: number) => void;
  /** How much passes; below zero when the clock goes back. */
  minutes: number;
}) {
  const hasTime = hasFeature(world, "time");
  const hasCalendar = hasFeature(world, "calendar");
  const moment = (
    label: string,
    { day, minute }: Moment,
    field?: ReactElement,
  ) => (
    // biome-ignore lint/a11y/useSemanticElements: two readings side by side, not a set of fields
    <div
      role="group"
      aria-label={label}
      className={s.moment}
      data-days={!hasTime || undefined}
    >
      <strong>
        {!hasTime ? dayAndMonth(day) : (field ?? clockOf(minute))}
      </strong>
      <span>
        {!hasTime
          ? weekday(day).toLocaleLowerCase("pl")
          : hasCalendar
            ? `${WEEKDAYS_SHORT[weekdayOf(day)]}, ${dayAndMonth(day)}`
            : PARTS_OF_DAY[partOfDay(minute)].name.toLocaleLowerCase("pl")}
      </span>
    </div>
  );
  return (
    <div className={s.moves}>
      {moment("Teraz", world)}
      <div className={s.passing}>
        <ArrowRight size={20} aria-hidden />
        {minutes ? (
          <span>
            {minutes < 0 ? "−" : ""}
            {/* A number never parts from its unit. */}
            {formatDuration(Math.abs(minutes)).replace(/(\d) /g, "$1\u00a0")}
          </span>
        ) : null}
      </div>
      {moment(
        "Będzie",
        after,
        <ClockInput
          aria-label="Do godziny"
          value={after.minute}
          onChange={onHour}
        />,
      )}
    </div>
  );
}

const MODES = [
  { value: "amount", label: "Ile czasu", Icon: Hourglass },
  { value: "until", label: "Do pory dnia", Icon: Sunset },
] as const;

function ModePicker({
  mode,
  onChange,
}: { mode: TimeMode; onChange: (mode: TimeMode) => void }) {
  const name = useId();
  return (
    <div className={s.modes} role="radiogroup" aria-label="Jak mija czas">
      {MODES.map(({ value, label, Icon }) => (
        <label key={value} className={s.mode}>
          <input
            type="radio"
            name={name}
            checked={mode === value}
            onChange={() => onChange(value)}
          />
          <Icon size={20} aria-hidden />
          {label}
        </label>
      ))}
    </div>
  );
}

const PART_KEYS = Object.keys(PARTS_OF_DAY) as PartOfDay[];

/** The hours of the day. Those already gone are tomorrow's: a line between two buttons parts them from today's. */
function PartPicker({
  now,
  today,
  target,
  onPick,
}: {
  now: number;
  /** All of them are today's, also the ones already gone. */
  today: boolean;
  target: number;
  onPick: (minute: number) => void;
}) {
  const dayOfPart = (part: PartOfDay) =>
    !today && PARTS_OF_DAY[part].at * 60 <= now ? "jutro" : "dziś";
  const first = dayOfPart("dawn");
  // The parts go from dawn to night, so tomorrow's are always the first ones.
  const cut = PART_KEYS.find((part) => dayOfPart(part) !== first);
  return (
    // biome-ignore lint/a11y/useSemanticElements: a row of buttons, not a set of fields
    <div className={s.parts} role="group" aria-label="Pora dnia">
      {PART_KEYS.map((part) => {
        const { name, at } = PARTS_OF_DAY[part];
        return (
          <div key={part} className={s.partSlot}>
            {part === cut ? (
              <span className={s.dayCut} aria-hidden>
                <span>{first}</span>
                <span>{dayOfPart(part)}</span>
              </span>
            ) : part === "dawn" && !cut ? (
              <span className={s.onlyDay} aria-hidden>
                {first}
              </span>
            ) : null}
            <PlainButton
              className={s.part}
              aria-pressed={target === at * 60}
              aria-description={dayOfPart(part)}
              onClick={() => onPick(at * 60)}
            >
              <PartOfDayIcon part={part} />
              {name}
            </PlainButton>
          </div>
        );
      })}
    </div>
  );
}

/** Which hour comes next: the first guess of "until". */
const nextPart = (minute: number) =>
  PARTS_OF_DAY[
    PART_KEYS.find((part) => PARTS_OF_DAY[part].at * 60 > minute) ?? "dawn"
  ].at * 60;

const PRESETS: Record<Preset, { label: string } & Elapsed> = {
  rest: { label: "10 min", minutes: 10, newDay: false },
  hour: { label: "1 godz.", minutes: 60, newDay: false },
  march: { label: "4 godz.", minutes: 240, newDay: false },
  night: { label: "Noc", minutes: 480, newDay: true },
};

export function TimePassedForm({
  onPass,
  onMove,
  gainsOf,
  sending = false,
  error,
  world,
}: {
  onPass: (elapsed: Elapsed) => void;
  /** Sets the campaign's moment and renews nothing; absent: it cannot be chosen. */
  onMove?: (to: Moment) => void;
  /** What so much time gives back by the rules. */
  gainsOf?: (elapsed: Elapsed) => readonly TimeGain[];
  sending?: boolean;
  error?: string | null;
  /** The campaign's date and hour, moved by the time that passes. */
  world?: CampaignWorld;
}) {
  const hasTime = hasFeature(world, "time");
  const moves = hasTime || hasFeature(world, "calendar") ? world : undefined;
  const night = nightMinutes(world);
  const [mode, setMode] = useState(readTimeMode);
  const [amount, setAmount] = useState(1);
  const [unit, setUnit] = useState<Unit>("h");
  const [target, setTarget] = useState(() => nextPart(world?.minute ?? 0));
  const [dayCalled, setDayCalled] = useState(false);
  const [sessionCalled, setSessionCalled] = useState(false);
  const [skips, setSkips] = useState(false);
  const [goesBack, setGoesBack] = useState(false);

  const changeMode = (next: TimeMode) => {
    setMode(next);
    saveTimeMode(next);
  };
  const minutes =
    world && mode === "until"
      ? minutesUntil(world, target)
      : Math.min(MAX_TIME_MINUTES, Math.max(0, amount) * UNIT_MINUTES[unit]);
  // The clock knows when it dawns.
  const newDay = world && hasTime ? reachesDawn(world, minutes) : dayCalled;
  const elapsed: Elapsed = {
    minutes,
    newDay,
    ...(sessionCalled ? { newSession: true } : {}),
  };
  const canGoBack =
    !!world && skips && mode === "until" && target < world.minute;
  const after: Moment | undefined =
    moves &&
    (canGoBack && goesBack
      ? { day: moves.day, minute: target }
      : worldAfter(moves, elapsed));
  const isNothing =
    skips && moves
      ? after?.day === moves.day && after.minute === moves.minute
      : minutes < 1 && !newDay && !sessionCalled;

  const minutesOf = (key: Preset) =>
    key === "night" ? night : PRESETS[key].minutes;
  const presets = Object.keys(PRESETS) as Preset[];
  const preset =
    presets.find(
      (key) =>
        minutesOf(key) === minutes &&
        (hasTime || PRESETS[key].newDay === newDay),
    ) ?? "custom";
  const pick = (key: Preset) => {
    const chosen = minutesOf(key);
    const inHours = chosen % 60 === 0;
    setUnit(inHours ? "h" : "min");
    setAmount(inHours ? chosen / 60 : chosen);
    setDayCalled(PRESETS[key].newDay);
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (isNothing || sending) return;
    if (skips && after) onMove?.({ day: after.day, minute: after.minute });
    else onPass(elapsed);
  };

  return (
    <form className={s.form} onSubmit={submit}>
      {moves && after ? (
        <Moves
          world={moves}
          after={after}
          minutes={canGoBack && goesBack ? target - moves.minute : minutes}
          onHour={(minute) => {
            setTarget(minute);
            if (mode !== "until") changeMode("until");
          }}
        />
      ) : null}
      {hasTime ? <ModePicker mode={mode} onChange={changeMode} /> : null}
      {hasTime && mode === "until" ? (
        <PartPicker
          now={world?.minute ?? 0}
          // The clock goes back: every hour is today's.
          today={skips && goesBack}
          target={target}
          onPick={setTarget}
        />
      ) : (
        <>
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
              onChange={(value) =>
                setAmount(Math.max(0, Math.floor(value || 0)))
              }
            />
            <Segmented<Unit>
              aria-label="Jednostka"
              size="sm"
              value={unit}
              onChange={(next) => {
                setUnit(next);
                // Whole days bring a new one; without a clock one can still say otherwise.
                if (next === "day" || unit === "day")
                  setDayCalled(next === "day");
                setAmount(
                  Math.min(amount, MAX_TIME_MINUTES / UNIT_MINUTES[next]),
                );
              }}
              options={[
                { value: "min", label: "minut" },
                { value: "h", label: "godzin" },
                { value: "day", label: "dni" },
              ]}
            />
          </div>
        </>
      )}
      {gainsOf ? <TimeGains gains={gainsOf(elapsed)} off={skips} /> : null}
      {hasTime ? null : (
        <Switch
          label="Nowy dzień"
          checked={dayCalled}
          onChange={(event) => setDayCalled(event.currentTarget.checked)}
        />
      )}
      <Switch
        label="Nowa sesja"
        checked={sessionCalled}
        onChange={(event) => setSessionCalled(event.currentTarget.checked)}
      />
      {moves && onMove ? (
        <Switch
          label="Bez regeneracji zasobów"
          checked={skips}
          onChange={(event) => setSkips(event.currentTarget.checked)}
        />
      ) : null}
      {canGoBack ? (
        <Switch
          label="Cofnij zegar, ten sam dzień"
          checked={goesBack}
          onChange={(event) => setGoesBack(event.currentTarget.checked)}
        />
      ) : null}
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
        {skips && after
          ? `Ustaw ${hasTime ? clockOf(after.minute) : dayAndMonth(after.day)}`
          : isNothing
            ? "Mija 0 min"
            : elapsedTitle(elapsed, `Mija ${formatDuration(minutes)}`)}
      </Button>
    </form>
  );
}

/** The form in a popover on `trigger`; it closes once `onPass` settles true. */
export function TimePassedPopover({
  trigger,
  onPass,
  onMove,
  gainsOf,
  world,
  settingsUrl,
  placement,
}: {
  trigger: ReactElement;
  onPass: (elapsed: Elapsed) => boolean | Promise<boolean>;
  onMove?: (to: Moment) => void;
  gainsOf?: (elapsed: Elapsed) => readonly TimeGain[];
  world?: CampaignWorld;
  /** Where the GM turns on the calendar and the clock; absent: nothing is said of them. */
  settingsUrl?: string;
  /** Beside the resources (`right-start`), so the bars it renews stay in sight. */
  placement?: Placement;
}) {
  return (
    <Popover
      trigger={trigger}
      title={hasFeature(world, "time") ? "Czas" : "Upływ czasu"}
      width={380}
      placement={placement}
    >
      {(close) => (
        <TimePassedBody
          onPass={onPass}
          onMove={onMove}
          gainsOf={gainsOf}
          close={close}
          world={world}
          settingsUrl={settingsUrl}
        />
      )}
    </Popover>
  );
}

function TimePassedBody({
  onPass,
  onMove,
  gainsOf,
  close,
  world,
  settingsUrl,
}: {
  onPass: (elapsed: Elapsed) => boolean | Promise<boolean>;
  close: () => void;
  onMove?: (to: Moment) => void;
  gainsOf?: (elapsed: Elapsed) => readonly TimeGain[];
  world?: CampaignWorld;
  settingsUrl?: string;
}) {
  const { sending, error, submit } = useSubmit();
  const pass = async (elapsed: Elapsed) => {
    if (await submit(() => onPass(elapsed), "Nie udało się. Spróbuj ponownie."))
      close();
  };
  return (
    <Stack gap="sm">
      <TimePassedForm
        onPass={(elapsed) => void pass(elapsed)}
        sending={sending}
        error={error}
        onMove={
          onMove &&
          ((to) => {
            onMove(to);
            close();
          })
        }
        gainsOf={gainsOf}
        world={world}
      />
      {settingsUrl ? (
        <Button
          size="compact-md"
          variant="subtle"
          component={Link}
          to={settingsUrl}
        >
          Włącz kalendarz, porę dnia lub pogodę
        </Button>
      ) : null}
    </Stack>
  );
}
