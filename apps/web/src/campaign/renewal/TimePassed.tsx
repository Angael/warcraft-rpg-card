/**
 * Why: "time passes" in one small panel, for the GM (the whole party, through the API) and for a player on their
 * own sheet (renewed in place). Quick picks for what happens at a table (a short rest, an hour, a march, a night)
 * and an exact amount; one button applies it.
 * Use in: the GM's campaign header (`TimePassedPopover` + campaignStore › passCampaignTime) and the sheet's
 * resources (with localTime › passTimeOnSheet). `TimePassedForm` is the body alone, for stories.
 * With the campaign's calendar or clock on (`world`) a night lasts at least to dawn, and it shows now and what will be. With the
 * clock it is the one panel of time: it also passes time until a part of the day, and corrects the hour (`onSetClock`).
 * Keep out: the rules of what renews (packages/campaign › timePassedValues) and the moment it shows (renewal*).
 */
import { useSubmit } from "@/lib/useSubmit";
import {
  Button,
  NumberInput,
  PlainButton,
  Popover,
  Segmented,
  Stack,
  Switch,
  Text,
  TextInput,
} from "@/ui";
import type { Placement } from "@floating-ui/react";
import {
  type CampaignWorld,
  type Elapsed,
  MAX_TIME_MINUTES,
  hasFeature,
  nightMinutes,
  timeUntil,
  weekdayOf,
  worldAfter,
} from "@wrpg/campaign";
import { ArrowRight, Hourglass, Sunrise } from "lucide-react";
import { type FormEvent, type ReactElement, useState } from "react";
import { Link } from "react-router";
import { PartOfDayIcon } from "../world/components/WorldIcons";
import {
  PARTS_OF_DAY,
  type PartOfDay,
  WEEKDAYS_SHORT,
  clockOf,
  dayAndMonth,
  minuteOf,
  partOfDay,
  weekday,
} from "../world/worldText";
import s from "./TimePassed.module.css";
import { elapsedTitle, formatDuration } from "./renewal";

type Unit = "min" | "h" | "day";
const UNIT_MINUTES: Record<Unit, number> = { min: 1, h: 60, day: 24 * 60 };
type Preset = "rest" | "hour" | "march" | "night" | "session";

/** The campaign's moment now and after the time that passes: "20:30 → 21:30". */
function Moves({ world, elapsed }: { world: CampaignWorld; elapsed: Elapsed }) {
  const hasTime = hasFeature(world, "time");
  const hasCalendar = hasFeature(world, "calendar");
  if (!hasTime && !hasCalendar) return null;
  const moment = (
    label: string,
    { day, minute }: Pick<CampaignWorld, "day" | "minute">,
  ) => (
    // biome-ignore lint/a11y/useSemanticElements: two readings side by side, not a set of fields
    <div
      role="group"
      aria-label={label}
      className={s.moment}
      data-days={!hasTime || undefined}
    >
      <strong>{hasTime ? clockOf(minute) : dayAndMonth(day)}</strong>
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
      <ArrowRight size={20} aria-hidden />
      {moment("Będzie", worldAfter(world, elapsed))}
    </div>
  );
}

const PRESETS: Record<Preset, { label: string } & Elapsed> = {
  rest: { label: "10 min", minutes: 10, newDay: false },
  hour: { label: "1 godz.", minutes: 60, newDay: false },
  march: { label: "4 godz.", minutes: 240, newDay: false },
  night: { label: "Noc", minutes: 480, newDay: true },
  session: { label: "Sesja", minutes: 0, newDay: false, newSession: true },
};

/** What renews, in one breath: the rules of renewal.ts › timePassedValues. */
export const TIME_RULES_NOTE =
  "Co minutę: Energia +10, Kondycja +1. Co 8 godz.: Zdrowie +1. Co 30 min: Triumf +1. Nowy dzień odnawia Przygotowanie, nowa sesja Przeznaczenie. Gniew poza walką wygasa.";

export function TimePassedForm({
  onPass,
  sending = false,
  error,
  forParty = false,
  world,
}: {
  onPass: (elapsed: Elapsed) => void;
  sending?: boolean;
  error?: string | null;
  /** The GM's: it renews every character of the campaign. */
  forParty?: boolean;
  /** The campaign's date and hour, moved by the time that passes. */
  world?: CampaignWorld;
}) {
  const presets = {
    ...PRESETS,
    night: { ...PRESETS.night, minutes: nightMinutes(world) },
  };
  const [amount, setAmount] = useState(1);
  const [unit, setUnit] = useState<Unit>("h");
  const [newDay, setNewDay] = useState(false);
  const [newSession, setNewSession] = useState(false);
  const minutes = Math.min(
    MAX_TIME_MINUTES,
    Math.max(0, amount) * UNIT_MINUTES[unit],
  );
  const preset =
    (Object.keys(PRESETS) as Preset[]).find(
      (key) =>
        presets[key].minutes === minutes &&
        presets[key].newDay === newDay &&
        !!presets[key].newSession === newSession,
    ) ?? "custom";

  const pick = (chosen: Elapsed) => {
    const inHours = chosen.minutes % 60 === 0;
    setUnit(inHours ? "h" : "min");
    setAmount(inHours ? chosen.minutes / 60 : chosen.minutes);
    setNewDay(chosen.newDay);
    setNewSession(!!chosen.newSession);
  };
  const elapsed: Elapsed = {
    minutes,
    newDay,
    ...(newSession ? { newSession } : {}),
  };
  const isNothing = minutes < 1 && !newDay && !newSession;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!isNothing && !sending) onPass(elapsed);
  };

  return (
    <form className={s.form} onSubmit={submit}>
      {world ? <Moves world={world} elapsed={elapsed} /> : null}
      <Segmented<Preset | "custom">
        aria-label="Szybki wybór"
        fullWidth
        size="sm"
        value={preset}
        onChange={(key) => {
          if (key !== "custom") pick(presets[key]);
        }}
        options={(Object.keys(PRESETS) as Preset[]).map((key) => ({
          value: key,
          label: PRESETS[key].label,
        }))}
      />
      {world && hasFeature(world, "time") ? (
        // biome-ignore lint/a11y/useSemanticElements: a row of buttons, not a set of fields
        <div className={s.parts} role="group" aria-label="Mija czas do">
          {(Object.keys(PARTS_OF_DAY) as PartOfDay[]).map((part) => {
            const until = timeUntil(world, PARTS_OF_DAY[part].at * 60);
            return (
              <PlainButton
                key={part}
                className={s.part}
                aria-pressed={
                  until.minutes === minutes && until.newDay === newDay
                }
                onClick={() => pick(until)}
              >
                <PartOfDayIcon part={part} />
                {PARTS_OF_DAY[part].name}
              </PlainButton>
            );
          })}
        </div>
      ) : null}
      <div className={s.exact}>
        <NumberInput
          aria-label="Ile czasu"
          className={s.amount}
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
            // Whole days bring a new one; the GM can still say otherwise.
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
      <Text size="xs" color="muted">
        {forParty ? "Dla wszystkich postaci kampanii. " : ""}
        {TIME_RULES_NOTE}
      </Text>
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

/** A mistake on the clock: nothing passes and nothing renews. */
function ClockFix({
  minute,
  onSet,
}: { minute: number; onSet: (minute: number) => void }) {
  const [draft, setDraft] = useState(clockOf(minute));
  const typed = minuteOf(draft);
  return (
    <form
      className={s.fix}
      onSubmit={(event) => {
        event.preventDefault();
        if (typed !== null) onSet(typed);
      }}
    >
      <TextInput
        type="time"
        label="Tylko popraw zegar"
        description="Czas nie mija, nic się nie odnawia."
        value={draft}
        onChange={({ currentTarget }) => setDraft(currentTarget.value)}
      />
      <Button
        type="submit"
        size="md"
        variant="default"
        disabled={typed === null || typed === minute}
      >
        Ustaw
      </Button>
    </form>
  );
}

/** The form in a popover on `trigger`; it closes once `onPass` settles true. */
export function TimePassedPopover({
  trigger,
  onPass,
  onSetClock,
  forParty,
  world,
  settingsUrl,
  placement,
}: {
  trigger: ReactElement;
  onPass: (elapsed: Elapsed) => boolean | Promise<boolean>;
  /** Corrects the hour, while the campaign's clock is on. */
  onSetClock?: (minute: number) => void;
  forParty?: boolean;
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
          onSetClock={onSetClock}
          close={close}
          forParty={forParty}
          world={world}
          settingsUrl={settingsUrl}
        />
      )}
    </Popover>
  );
}

function TimePassedBody({
  onPass,
  onSetClock,
  close,
  forParty,
  world,
  settingsUrl,
}: {
  onPass: (elapsed: Elapsed) => boolean | Promise<boolean>;
  close: () => void;
  /** Corrects the hour, while the campaign's clock is on. */
  onSetClock?: (minute: number) => void;
  forParty?: boolean;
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
        forParty={forParty}
        world={world}
      />
      {world && onSetClock && hasFeature(world, "time") ? (
        <ClockFix
          minute={world.minute}
          onSet={(minute) => {
            onSetClock(minute);
            close();
          }}
        />
      ) : null}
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
