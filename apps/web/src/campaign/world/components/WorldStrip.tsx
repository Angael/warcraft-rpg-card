/**
 * Why: where the story is now, in one line at the top of the campaign: the date, the hour, the weather and what comes next. It has
 * only the parts the GM has turned on, and is not there at all without any.
 * The date and the next event lead to the calendar. The GM's hour opens the one panel of time (`timePanel`: passing it and
 * correcting the clock), their weather its editor, which also leads to the draw (WeatherDraw); players only read.
 * Use in: CampaignPage. Keep out: passing time (renewal/TimePassed) and the calendar itself (CampaignCalendarPage).
 */
import { Button, Group, IconButton, PlainButton, Popover, cx } from "@/ui";
import {
  type CampaignAction,
  type CampaignView,
  hasFeature,
} from "@wrpg/campaign";
import { CalendarDays, CloudSun, Dices, Hourglass } from "lucide-react";
import { type ReactElement, type ReactNode, useId, useState } from "react";
import { Link } from "react-router";
import { calendarPath } from "../calendarPath";
import {
  PARTS_OF_DAY,
  clockOf,
  dayAndMonth,
  fullDate,
  partOfDay,
  relativeDay,
  weatherName,
  weekday,
} from "../worldText";
import { WeatherDraw } from "./WeatherDraw";
import { WeatherForm } from "./WeatherForm";
import { WeatherScene } from "./WeatherScene";
import { MarkSign, PartOfDayIcon } from "./WorldIcons";
import s from "./WorldStrip.module.css";

/** An event further away than this is only in the calendar. */
const SOON_DAYS = 14;

type Send = (action: CampaignAction) => void;

export function WorldStrip({
  view,
  onSend,
  timePanel,
}: {
  view: CampaignView;
  onSend: Send;
  /** The GM's panel of time, opened from this button. */
  timePanel?: (trigger: ReactElement) => ReactNode;
}) {
  const [isDrawing, setIsDrawing] = useState(false);
  const weatherButton = useId();
  const { world } = view.state;
  const isGm = view.role === "gm";
  if (!world) return null;
  const { day, minute, weather, events } = world;
  const hasCalendar = hasFeature(world, "calendar");
  const hasTime = hasFeature(world, "time");
  const showsWeather = hasFeature(world, "weather") && (isGm || weather);
  if (!hasCalendar && !hasTime && !showsWeather) return null;

  const part = partOfDay(minute);
  const isNight = hasTime && part === "night";
  const next = hasCalendar
    ? events.find((event) => event.day >= day && event.day <= day + SOON_DAYS)
    : undefined;
  const clock = (
    <>
      <PartOfDayIcon part={part} />
      <span>
        <strong className={s.clock}>{clockOf(minute)}</strong>{" "}
        <span className={s.soft}>
          {PARTS_OF_DAY[part].name.toLocaleLowerCase("pl")}
        </span>
      </span>
    </>
  );
  const sky = weather ? (
    <>
      <WeatherScene look={weather} isNight={isNight} className={s.scene} />
      <strong>{weatherName(weather)}</strong>
    </>
  ) : (
    <>
      <CloudSun size={18} aria-hidden />
      <span className={s.soft}>Ustaw pogodę</span>
    </>
  );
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
        timePanel ? (
          timePanel(
            <PlainButton
              className={cx(s.item, s.link)}
              aria-label={`Czas: ${clockOf(minute)}`}
            >
              {clock}
              <Hourglass size={15} className={s.passes} aria-hidden />
            </PlainButton>,
          )
        ) : (
          <span className={s.item}>{clock}</span>
        )
      ) : null}
      {!showsWeather ? null : isGm ? (
        <Popover
          title="Pogoda"
          header={(close) => (
            <Group justify="space-between" gap="sm">
              <strong>Pogoda</strong>
              <Button
                size="sm"
                variant="light"
                leftSection={<Dices size={16} />}
                onClick={() => {
                  close();
                  setIsDrawing(true);
                }}
              >
                Wylosuj
              </Button>
            </Group>
          )}
          width={620}
          trigger={
            <PlainButton
              id={weatherButton}
              className={cx(s.item, s.link, s.sky)}
            >
              {sky}
            </PlainButton>
          }
        >
          {(close) => (
            <WeatherForm
              weather={weather}
              isNight={isNight}
              onSet={(to) => onSend({ type: "setWeather", weather: to })}
              onDone={close}
            />
          )}
        </Popover>
      ) : (
        <span className={cx(s.item, s.sky)}>{sky}</span>
      )}
      {isGm && showsWeather && isDrawing ? (
        <WeatherDraw
          campaignId={view.id}
          isNight={isNight}
          onSet={(to) => onSend({ type: "setWeather", weather: to })}
          onClose={() => {
            setIsDrawing(false);
            // The button that opened it is gone with its popover.
            setTimeout(() => document.getElementById(weatherButton)?.focus());
          }}
        />
      ) : null}
      {next ? (
        <Link
          className={cx(s.item, s.link, s.next)}
          to={calendarPath(view.id, next.day)}
        >
          <MarkSign mark={next} size={17} />
          <span className={s.nextText}>
            <span className={s.soft}>
              {relativeDay(next.day, day)}
              {next.day - day > 1 ? `, ${dayAndMonth(next.day)}` : ""}:
            </span>{" "}
            {next.title}
          </span>
        </Link>
      ) : null}
      {timePanel && !hasTime ? (
        <span className={s.passing}>
          {timePanel(
            <IconButton size={36} tooltip="Upływ czasu">
              <Hourglass size={18} />
            </IconButton>,
          )}
        </span>
      ) : null}
    </section>
  );
}
