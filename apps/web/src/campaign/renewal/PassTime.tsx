/**
 * Why: how the GM says that time has passed, while talking: ready sentences with the hour they lead to, and one field for
 * anything else ("25 min", "3 dni", "19:45"). A click is the whole job. Only a new day is said once more with a button, because it
 * asks the players their questions of the day. A wrong clock is put right apart from that (`ClockFix`): nothing passes or renews.
 * It works without the calendar and the clock too; then only how long is said.
 * Use in: CampaignPage (`PassTimePopover`). `PassTime` is the body alone, for stories.
 * Keep out: what renews (packages/campaign › timePassedValues), reading the text (timeWords), a new session (SessionButton) and the
 * player's own sheet (TimePassed).
 */
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useSubmit } from "@/lib/useSubmit";
import {
  Button,
  ClockInput,
  Group,
  PlainButton,
  Popover,
  Stack,
  Text,
} from "@/ui";
import {
  type CampaignWorld,
  type Elapsed,
  hasFeature,
  worldAfter,
} from "@wrpg/campaign";
import { BedDouble, Hourglass, Pencil, Sunrise } from "lucide-react";
import { type ReactElement, useRef, useState } from "react";
import { Link } from "react-router";
import { DateField } from "../world/components/DateField";
import { PartOfDayIcon } from "../world/components/WorldIcons";
import { clockOf, dayAndMonth, relativeDay } from "../world/worldText";
import s from "./PassTime.module.css";
import { type TimeGain, TimeGains } from "./TimeGains";
import { type TimePick, readyPicks, writtenPicks } from "./timeWords";

type Moment = Pick<CampaignWorld, "day" | "minute">;

export interface PassTimeProps {
  /** Absent until the GM turns on the calendar, the hour or the weather. */
  world?: CampaignWorld;
  /** What so much time gives back by the rules. */
  gainsOf: (elapsed: Elapsed) => readonly TimeGain[];
  /** False when it did not go through. */
  onPass: (elapsed: Elapsed) => boolean | Promise<boolean>;
  /** Sets the date and the hour and renews nothing. */
  onFix: (to: Partial<Moment>) => void;
  /** Where the GM turns on the calendar and the clock; absent: nothing is said of them. */
  settingsUrl?: string;
}

function PickIcon({ kind }: Pick<TimePick, "kind">) {
  if (kind === "amount") return <Hourglass size={18} aria-hidden />;
  if (kind === "night") return <BedDouble size={18} aria-hidden />;
  return <PartOfDayIcon part={kind} />;
}

/** The day, when it is another one, and the hour: what of them the campaign has. */
function Lands({ world, elapsed }: { world: CampaignWorld; elapsed: Elapsed }) {
  const after = worldAfter(world, elapsed);
  const ahead = after.day - world.day;
  const day = !ahead
    ? null
    : ahead > 1 && hasFeature(world, "calendar")
      ? dayAndMonth(after.day)
      : relativeDay(after.day, world.day).toLocaleLowerCase("pl");
  return (
    <span className={s.lands}>
      {day}{" "}
      {hasFeature(world, "time") ? (
        <strong>{clockOf(after.minute)}</strong>
      ) : null}
    </span>
  );
}

const newDayText = (world: CampaignWorld | undefined, elapsed: Elapsed) => {
  if (!world) return "Nowy dzień";
  const after = worldAfter(world, elapsed);
  const facts = [
    hasFeature(world, "calendar") ? dayAndMonth(after.day) : null,
    hasFeature(world, "time") ? clockOf(after.minute) : null,
  ].filter(Boolean);
  return facts.length ? `Nowy dzień: ${facts.join(", ")}` : "Nowy dzień";
};

function ClockFix({
  world,
  onFix,
  onBack,
}: {
  world: CampaignWorld;
  onFix: PassTimeProps["onFix"];
  onBack: () => void;
}) {
  const [{ day, minute }, setTo] = useState<Moment>(world);
  const hasTime = hasFeature(world, "time");
  const hasCalendar = hasFeature(world, "calendar");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onFix({
          ...(hasCalendar ? { day } : {}),
          ...(hasTime ? { minute } : {}),
        });
      }}
    >
      <Stack gap="sm">
        {hasTime ? (
          <div className={s.hour}>
            <ClockInput
              aria-label="Poprawna godzina"
              value={minute}
              onChange={(next) => setTo({ day, minute: next })}
            />
          </div>
        ) : null}
        {hasCalendar ? (
          <DateField
            label="Poprawna data"
            day={day}
            onChange={(next) => setTo({ day: next, minute })}
          />
        ) : null}
        <Text size="sm" color="muted">
          Karty postaci się nie zmienią.
        </Text>
        <Group gap="xs" justify="flex-end">
          <Button variant="subtle" tone="neutral" onClick={onBack}>
            Wróć
          </Button>
          <Button type="submit">
            Ustaw {hasTime ? clockOf(minute) : dayAndMonth(day)}
          </Button>
        </Group>
      </Stack>
    </form>
  );
}

export function PassTime({
  world,
  gainsOf,
  onPass,
  onFix,
  settingsUrl,
}: PassTimeProps) {
  const { sending, error, submit } = useSubmit();
  /** A double click is one: time passes once. */
  const isBusy = useRef(false);
  const [text, setText] = useState("");
  const [at, setAt] = useState(0);
  /** The new day pointed at waits for the button. */
  const [asks, setAsks] = useState(false);
  const [fixes, setFixes] = useState(false);
  const hasTime = hasFeature(world, "time");
  const canFix = hasTime || hasFeature(world, "calendar");

  if (fixes && world)
    return (
      <ClockFix world={world} onFix={onFix} onBack={() => setFixes(false)} />
    );

  const picks = text.trim() ? writtenPicks(world, text) : readyPicks(world);
  const chosen = picks[at];
  const pass = async (elapsed: Elapsed) => {
    if (isBusy.current) return;
    isBusy.current = true;
    await submit(() => onPass(elapsed), "Nie udało się. Spróbuj ponownie.");
    isBusy.current = false;
  };
  const choose = (index: number) => {
    const pick = picks[index];
    if (!pick) return;
    setAt(index);
    setAsks(pick.elapsed.newDay);
    if (!pick.elapsed.newDay) void pass(pick.elapsed);
  };
  const point = (index: number) => {
    if (!asks) setAt(index);
  };
  return (
    <form
      className={s.form}
      onSubmit={(event) => {
        event.preventDefault();
        if (asks && chosen) void pass(chosen.elapsed);
        else choose(at);
      }}
    >
      <input
        aria-label="Ile czasu mija"
        className={s.field}
        placeholder={hasTime ? "25 min, 3 dni albo 19:45" : "25 min albo 3 dni"}
        value={text}
        autoComplete="off"
        spellCheck={false}
        onChange={({ currentTarget }) => {
          setText(currentTarget.value);
          setAt(0);
          setAsks(false);
        }}
        onKeyDown={(event) => {
          const by = { ArrowDown: 1, ArrowUp: -1 }[event.key];
          if (!by || !picks.length) return;
          event.preventDefault();
          setAsks(false);
          setAt((at + by + picks.length) % picks.length);
        }}
      />
      {picks.length ? (
        <ul className={s.picks} aria-label="Ile czasu">
          {picks.map((pick, index) => (
            <li key={pick.id}>
              <PlainButton
                className={s.pick}
                data-on={index === at || undefined}
                disabled={sending}
                onPointerMove={() => point(index)}
                onFocus={() => point(index)}
                onClick={() => choose(index)}
              >
                <PickIcon kind={pick.kind} />
                <span>{pick.label}</span>
                {pick.elapsed.newDay ? (
                  <span className={s.dawn}>
                    <Sunrise size={15} aria-hidden /> nowy dzień
                  </span>
                ) : null}
                {world ? <Lands world={world} elapsed={pick.elapsed} /> : null}
              </PlainButton>
            </li>
          ))}
        </ul>
      ) : (
        <Text size="sm" color="muted">
          {hasTime
            ? "Napisz, ile minęło albo która jest godzina. Najwyżej 7 dni."
            : "Napisz, ile minęło. Najwyżej 7 dni."}
        </Text>
      )}
      {chosen ? (
        <TimeGains gains={gainsOf(chosen.elapsed).filter(({ by }) => by)} />
      ) : null}
      {error ? (
        <Text size="sm" color="danger">
          {error}
        </Text>
      ) : null}
      {asks && chosen ? (
        <Button
          type="submit"
          fullWidth
          loading={sending}
          leftSection={<Sunrise size={16} />}
        >
          {newDayText(world, chosen.elapsed)}
        </Button>
      ) : null}
      {canFix ? (
        <PlainButton className={s.fix} onClick={() => setFixes(true)}>
          <Pencil size={13} aria-hidden />
          {hasTime ? "Popraw zegar" : "Popraw datę"}
        </PlainButton>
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
    </form>
  );
}

/** The panel in a popover on `trigger`; it closes once the time has passed or the clock is right. */
export function PassTimePopover({
  trigger,
  onPass,
  onFix,
  ...rest
}: PassTimeProps & { trigger: ReactElement }) {
  // A phone would open its keyboard over the ready picks.
  const isTouch = useMediaQuery("(pointer: coarse)");
  return (
    <Popover
      trigger={trigger}
      title="Czas"
      width={380}
      // Under the strip also at the page's edge, where a centred panel would not fit.
      placement="bottom-start"
      focusField={!isTouch}
    >
      {(close) => (
        <PassTime
          {...rest}
          onPass={async (elapsed) => {
            const ok = await onPass(elapsed);
            if (ok) close();
            return ok;
          }}
          onFix={(to) => {
            onFix(to);
            close();
          }}
        />
      )}
    </Popover>
  );
}
