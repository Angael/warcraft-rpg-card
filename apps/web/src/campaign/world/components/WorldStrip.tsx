/**
 * Why: where the story is now, in one line at the top of the campaign: the date, the hour, the weather and what comes next. It has
 * only the parts the GM has turned on, and is not there at all without any.
 * The date and the next event lead to the calendar. The GM corrects the hour and sets the weather on their own words, and passes
 * time beside them (`passing`); players only read.
 * Use in: CampaignPage. Keep out: passing time (renewal/TimePassed) and the calendar itself (CampaignCalendarPage).
 */
import {
  Button,
  ChoiceList,
  PlainButton,
  Popover,
  Text,
  TextInput,
  cx,
} from "@/ui";
import {
  type CampaignAction,
  type CampaignView,
  MAX_WEATHER_NOTE,
  WEATHER_KINDS,
  type Weather,
  type WeatherKind,
  hasFeature,
} from "@wrpg/campaign";
import { CalendarDays, CloudSun } from "lucide-react";
import { type FormEvent, type ReactNode, useState } from "react";
import { Link } from "react-router";
import { calendarPath } from "../calendarPath";
import {
  PARTS_OF_DAY,
  type PartOfDay,
  WEATHER_NAMES,
  clockOf,
  dayAndMonth,
  fullDate,
  minuteOf,
  partOfDay,
  relativeDay,
  weekday,
} from "../worldText";
import { EventIcon, PartOfDayIcon, WeatherIcon } from "./WorldIcons";
import s from "./WorldStrip.module.css";

/** An event further away than this is only in the calendar. */
const SOON_DAYS = 14;

type Send = (action: CampaignAction) => void;

function HourForm({
  minute,
  onSet,
}: { minute: number; onSet: (minute: number) => void }) {
  const [draft, setDraft] = useState(clockOf(minute));
  const typed = minuteOf(draft);
  return (
    <form
      className={s.form}
      onSubmit={(event) => {
        event.preventDefault();
        if (typed !== null) onSet(typed);
      }}
    >
      <div className={s.parts}>
        {(Object.keys(PARTS_OF_DAY) as PartOfDay[]).map((part) => (
          <PlainButton
            key={part}
            className={s.part}
            aria-pressed={partOfDay(minute) === part}
            onClick={() => onSet(PARTS_OF_DAY[part].at * 60)}
          >
            <PartOfDayIcon part={part} />
            {PARTS_OF_DAY[part].name}
          </PlainButton>
        ))}
      </div>
      <div className={s.exact}>
        <TextInput
          type="time"
          aria-label="Dokładna godzina"
          className={s.grow}
          value={draft}
          onChange={(event) => setDraft(event.currentTarget.value)}
        />
        <Button type="submit" size="md" disabled={typed === null}>
          Ustaw
        </Button>
      </div>
      <Text size="xs" color="muted">
        To tylko poprawka zegara. Zasoby odnawia „Upływ czasu”.
      </Text>
    </form>
  );
}

function WeatherForm({
  weather,
  onSet,
}: { weather: Weather | undefined; onSet: (weather: Weather | null) => void }) {
  const [kind, setKind] = useState<WeatherKind | undefined>(weather?.kind);
  const [note, setNote] = useState(weather?.note ?? "");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (kind) onSet({ kind, ...(note.trim() ? { note: note.trim() } : {}) });
  };
  return (
    <form className={s.form} onSubmit={submit}>
      <ChoiceList<WeatherKind>
        aria-label="Pogoda"
        minColumnWidth={140}
        value={kind}
        onChange={setKind}
        options={WEATHER_KINDS.map((value) => ({
          value,
          label: (
            <span className={s.weather}>
              <WeatherIcon kind={value} /> {WEATHER_NAMES[value]}
            </span>
          ),
        }))}
      />
      <TextInput
        label="Skutki"
        placeholder="np. ślady zmywa deszcz"
        maxLength={MAX_WEATHER_NOTE}
        value={note}
        onChange={(event) => setNote(event.currentTarget.value)}
      />
      <div className={s.exact}>
        {weather ? (
          <Button variant="subtle" tone="neutral" onClick={() => onSet(null)}>
            Bez pogody
          </Button>
        ) : null}
        <Button type="submit" className={s.grow} disabled={!kind}>
          Ustaw pogodę
        </Button>
      </div>
    </form>
  );
}

/** A part the GM may change, or the same words for a player. */
function Part({
  title,
  width,
  editor,
  className,
  children,
}: {
  title: string;
  width: number;
  editor: ((close: () => void) => ReactNode) | null;
  className?: string;
  children: ReactNode;
}) {
  if (!editor) return <span className={cx(s.item, className)}>{children}</span>;
  return (
    <Popover
      title={title}
      width={width}
      trigger={
        <PlainButton className={cx(s.item, s.link, className)}>
          {children}
        </PlainButton>
      }
    >
      {editor}
    </Popover>
  );
}

export function WorldStrip({
  view,
  onSend,
  passing,
}: {
  view: CampaignView;
  onSend: Send;
  /** The GM's button that passes time. */
  passing?: ReactNode;
}) {
  const { world } = view.state;
  const isGm = view.role === "gm";
  if (!world) return null;
  const { day, minute, weather, events } = world;
  const hasCalendar = hasFeature(world, "calendar");
  const hasTime = hasFeature(world, "time");
  const showsWeather = hasFeature(world, "weather") && (isGm || weather);
  if (!hasCalendar && !hasTime && !showsWeather) return null;

  const part = partOfDay(minute);
  const next = hasCalendar
    ? events.find(
        (event) =>
          event.day <= day + SOON_DAYS &&
          (event.day > day ||
            (event.day === day &&
              (!hasTime ||
                event.minute === undefined ||
                event.minute >= minute))),
      )
    : undefined;
  return (
    <section className={s.strip} aria-label="Czas i pogoda">
      {hasCalendar ? (
        <Link
          className={cx(s.item, s.link)}
          to={calendarPath(view.id)}
          aria-label={`Kalendarz: ${weekday(day)}, ${fullDate(day)}`}
        >
          <CalendarDays size={18} aria-hidden />
          <span>
            <span className={s.weekday}>{weekday(day)}, </span>
            <strong>{fullDate(day)}</strong>
          </span>
        </Link>
      ) : null}
      {hasTime ? (
        <Part
          title="Która godzina"
          width={340}
          editor={
            isGm
              ? (close) => (
                  <HourForm
                    minute={minute}
                    onSet={(to) => {
                      onSend({ type: "setWorldTime", minute: to });
                      close();
                    }}
                  />
                )
              : null
          }
        >
          <PartOfDayIcon part={part} />
          <span>
            <strong className={s.clock}>{clockOf(minute)}</strong>{" "}
            <span className={s.soft}>
              {PARTS_OF_DAY[part].name.toLocaleLowerCase("pl")}
            </span>
          </span>
        </Part>
      ) : null}
      {showsWeather ? (
        <Part
          title="Pogoda"
          width={360}
          className={s.sky}
          editor={
            isGm
              ? (close) => (
                  <WeatherForm
                    weather={weather}
                    onSet={(to) => {
                      onSend({ type: "setWeather", weather: to });
                      close();
                    }}
                  />
                )
              : null
          }
        >
          {weather ? (
            <>
              <WeatherIcon
                kind={weather.kind}
                isNight={hasTime && part === "night"}
              />
              <span>
                <strong>{WEATHER_NAMES[weather.kind]}</strong>
                {weather.note ? (
                  <span className={s.soft}> · {weather.note}</span>
                ) : null}
              </span>
            </>
          ) : (
            <>
              <CloudSun size={18} aria-hidden />
              <span className={s.soft}>Ustaw pogodę</span>
            </>
          )}
        </Part>
      ) : null}
      {next ? (
        <Link
          className={cx(s.item, s.link, s.next)}
          to={calendarPath(view.id, next.day)}
        >
          <EventIcon kind={next.kind} size={17} />
          <span className={s.nextText}>
            <span className={s.soft}>
              {relativeDay(next.day, day)}
              {hasTime && next.minute !== undefined
                ? `, ${clockOf(next.minute)}`
                : next.day - day > 1
                  ? `, ${dayAndMonth(next.day)}`
                  : ""}
              :
            </span>{" "}
            {next.title}
          </span>
        </Link>
      ) : null}
      {passing ? <span className={s.passing}>{passing}</span> : null}
    </section>
  );
}
