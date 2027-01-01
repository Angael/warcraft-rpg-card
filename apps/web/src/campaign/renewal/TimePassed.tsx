/**
 * Why: "time passes" in one small panel, for the GM (the whole party, through the API) and for a player on their
 * own sheet (renewed in place). Quick picks for what happens at a table (a short rest, an hour, a march, a night)
 * and an exact amount; one button applies it.
 * Use in: the GM's campaign header (`TimePassedPopover` + campaignStore › passCampaignTime) and the sheet's
 * resources (with localTime › passTimeOnSheet). `TimePassedForm` is the body alone, for stories.
 * With the campaign's calendar or clock on (`world`) a night lasts at least to dawn, and it says what day and hour it will be.
 * Keep out: the rules of what renews (packages/campaign › timePassedValues) and the moment it shows (renewal*).
 */
import { useSubmit } from "@/lib/useSubmit";
import {
  Button,
  NumberInput,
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
  nightMinutes,
  worldAfter,
} from "@wrpg/campaign";
import { Hourglass, Sunrise } from "lucide-react";
import { type FormEvent, type ReactElement, useState } from "react";
import { Link } from "react-router";
import { clockOf, fullDate, weekday } from "../world/worldText";
import s from "./TimePassed.module.css";
import { elapsedTitle, formatDuration } from "./renewal";

type Unit = "min" | "h" | "day";
const UNIT_MINUTES: Record<Unit, number> = { min: 1, h: 60, day: 24 * 60 };
type Preset = "rest" | "hour" | "march" | "night" | "session";

/** What the campaign's calendar and clock will say: "Będzie sobota, 15 marca 33, 06:00". */
const willBe = (world: CampaignWorld | undefined, elapsed: Elapsed) => {
  if (!world) return null;
  const { day, minute } = worldAfter(world, elapsed);
  const words = [
    hasFeature(world, "calendar")
      ? `${weekday(day).toLocaleLowerCase("pl")}, ${fullDate(day)}`
      : "",
    hasFeature(world, "time") ? clockOf(minute) : "",
  ].filter(Boolean);
  return words.length ? `Będzie ${words.join(", ")}` : null;
};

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

  const pick = (key: Preset | "custom") => {
    if (key === "custom") return;
    const chosen = presets[key];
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
  const after = willBe(world, elapsed);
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
        onChange={pick}
        options={(Object.keys(PRESETS) as Preset[]).map((key) => ({
          value: key,
          label: PRESETS[key].label,
        }))}
      />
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
      {after && !isNothing ? <Text weight="semibold">{after}</Text> : null}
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

/** The form in a popover on `trigger`; it closes once `onPass` settles true. */
export function TimePassedPopover({
  trigger,
  onPass,
  forParty,
  world,
  settingsUrl,
  placement,
}: {
  trigger: ReactElement;
  onPass: (elapsed: Elapsed) => boolean | Promise<boolean>;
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
      title="Upływ czasu"
      width={360}
      placement={placement}
    >
      {(close) => (
        <TimePassedBody
          onPass={onPass}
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
  close,
  forParty,
  world,
  settingsUrl,
}: {
  onPass: (elapsed: Elapsed) => boolean | Promise<boolean>;
  close: () => void;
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
