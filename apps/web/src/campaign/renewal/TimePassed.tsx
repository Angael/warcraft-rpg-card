/**
 * Why: "time passes" in one small panel, for the GM (the whole party, through the API) and for a player on their
 * own sheet (renewed in place). Quick picks for what happens at a table (a short rest, an hour, a march, a night)
 * and an exact amount; one button applies it.
 * Use in: the GM's campaign header (`TimePassedPopover` + campaignStore › passCampaignTime) and the sheet's
 * resources (with localTime › passTimeOnSheet). `TimePassedForm` is the body alone, for stories.
 * Keep out: the rules of what renews (packages/campaign › timePassedValues) and the moment it shows (renewal*).
 */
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
import { type Elapsed, MAX_TIME_MINUTES } from "@wrpg/campaign";
import { Hourglass, Sunrise } from "lucide-react";
import { type FormEvent, type ReactElement, useState } from "react";
import s from "./TimePassed.module.css";
import { elapsedTitle, formatDuration } from "./renewal";

type Unit = "min" | "h";
type Preset = "rest" | "hour" | "march" | "night" | "session";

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
}: {
  onPass: (elapsed: Elapsed) => void;
  sending?: boolean;
  error?: string | null;
  /** The GM's: it renews every character of the campaign. */
  forParty?: boolean;
}) {
  const [amount, setAmount] = useState(1);
  const [unit, setUnit] = useState<Unit>("h");
  const [newDay, setNewDay] = useState(false);
  const [newSession, setNewSession] = useState(false);
  const minutes = Math.min(
    MAX_TIME_MINUTES,
    Math.max(0, amount) * (unit === "h" ? 60 : 1),
  );
  const preset =
    (Object.keys(PRESETS) as Preset[]).find(
      (key) =>
        PRESETS[key].minutes === minutes &&
        PRESETS[key].newDay === newDay &&
        !!PRESETS[key].newSession === newSession,
    ) ?? "custom";

  const pick = (key: Preset | "custom") => {
    if (key === "custom") return;
    const chosen = PRESETS[key];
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
          max={unit === "h" ? MAX_TIME_MINUTES / 60 : MAX_TIME_MINUTES}
          onChange={(value) => setAmount(Math.max(0, Math.floor(value || 0)))}
        />
        <Segmented<Unit>
          aria-label="Jednostka"
          size="sm"
          value={unit}
          onChange={setUnit}
          options={[
            { value: "min", label: "minut" },
            { value: "h", label: "godzin" },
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

/** The form in a popover on `trigger`; it closes once `onPass` settles true. */
export function TimePassedPopover({
  trigger,
  onPass,
  forParty,
  placement,
}: {
  trigger: ReactElement;
  onPass: (elapsed: Elapsed) => boolean | Promise<boolean>;
  forParty?: boolean;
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
        <TimePassedBody onPass={onPass} close={close} forParty={forParty} />
      )}
    </Popover>
  );
}

function TimePassedBody({
  onPass,
  close,
  forParty,
}: {
  onPass: (elapsed: Elapsed) => boolean | Promise<boolean>;
  close: () => void;
  forParty?: boolean;
}) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pass = async (elapsed: Elapsed) => {
    setSending(true);
    setError(null);
    const ok = await onPass(elapsed);
    setSending(false);
    if (ok) close();
    else setError("Nie udało się. Spróbuj ponownie.");
  };
  return (
    <Stack gap="sm">
      <TimePassedForm
        onPass={(elapsed) => void pass(elapsed)}
        sending={sending}
        error={error}
        forParty={forParty}
      />
    </Stack>
  );
}
