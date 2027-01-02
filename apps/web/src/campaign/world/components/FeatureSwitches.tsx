/**
 * Why: the parts of a campaign a table may not need, each turned on by its GM: the calendar, the hour and the weather. Off means
 * gone for everybody, and back as it was when turned on again. Each has a small picture of what it holds now, grey while off.
 * The whole row is the switch.
 * Use in: CampaignSettingsPage, for the GM. Keep out: setting the date, the hour and the weather (WorldStrip and the calendar).
 */
import { Switch } from "@/ui";
import {
  type CampaignWorld,
  NEW_WORLD,
  WORLD_FEATURES,
  type WorldFeature,
  dateOf,
  hasFeature,
} from "@wrpg/campaign";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { calendarPath } from "../calendarPath";
import {
  MONTHS,
  PARTS_OF_DAY,
  clockOf,
  fullDate,
  partOfDay,
  weatherName,
} from "../worldText";
import s from "./FeatureSwitches.module.css";
import { WeatherScene } from "./WeatherScene";

/** The sun's way over the day, with the sun (or the moon) where the hour puts it. */
function Dial({ minute }: { minute: number }) {
  const part = partOfDay(minute);
  const isNight = part === "night";
  // From dawn to night across the sky; the night's own way is the same arc again.
  const start = PARTS_OF_DAY[isNight ? "night" : "dawn"].from * 60;
  const end = PARTS_OF_DAY[isNight ? "dawn" : "night"].from * 60;
  const day = 24 * 60;
  const way = ((minute - start + day) % day) / ((end - start + day) % day);
  const angle = Math.PI * (1 - way);
  return (
    <span className={s.dial} data-part={part}>
      <svg viewBox="0 0 96 64" aria-hidden="true">
        <path className={s.arc} d="M12 52a36 36 0 0 1 72 0" />
        <circle
          className={s.star}
          cx={48 + 36 * Math.cos(angle)}
          cy={52 - 36 * Math.sin(angle)}
          r="9"
        />
        <path className={s.ground} d="M0 52h96v12H0Z" />
      </svg>
    </span>
  );
}

const PARTS: Record<
  WorldFeature,
  {
    name: string;
    text: string;
    picture: (world: CampaignWorld) => ReactNode;
    /** What it holds now, while it is on. */
    now: (world: CampaignWorld) => string;
  }
> = {
  calendar: {
    name: "Kalendarz",
    text: "Data w Azeroth, wspólne wydarzenia i notatki przypięte do dni.",
    picture: ({ day }) => {
      const { month, date } = dateOf(day);
      return (
        <span className={s.leaf}>
          <span className={s.month}>{MONTHS[month - 1]}</span>
          <span className={s.date}>{date}</span>
        </span>
      );
    },
    now: ({ day }) => `Dziś jest ${fullDate(day)}.`,
  },
  time: {
    name: "Pora dnia",
    text: "Godzina nad stołem. Przesuwa ją upływ czasu.",
    picture: ({ minute }) => <Dial minute={minute} />,
    now: ({ minute }) =>
      `Teraz ${clockOf(minute)}, ${PARTS_OF_DAY[partOfDay(minute)].name.toLocaleLowerCase("pl")}.`,
  },
  weather: {
    name: "Pogoda",
    text: "Nastrój sceny: wybierasz ją albo losujesz nad stołem.",
    picture: ({ weather }) => (
      <WeatherScene look={weather ?? { kind: "clouds" }} className={s.sky} />
    ),
    now: ({ weather }) =>
      weather ? `Teraz: ${weatherName(weather)}.` : "Jeszcze nie wybrana.",
  },
};

export function FeatureSwitches({
  campaignId,
  world = NEW_WORLD,
  onChange,
}: {
  campaignId: string;
  world: CampaignWorld | undefined;
  onChange: (feature: WorldFeature, on: boolean) => void;
}) {
  return (
    <ul className={s.list}>
      {WORLD_FEATURES.map((feature) => {
        const isOn = hasFeature(world, feature);
        const { name, text, picture, now } = PARTS[feature];
        const today = isOn ? now(world) : null;
        return (
          <li key={feature} className={s.item} data-on={isOn || undefined}>
            <span className={s.picture} aria-hidden>
              {picture(world)}
            </span>
            <div className={s.body}>
              <Switch
                className={s.toggle}
                label={name}
                checked={isOn}
                onChange={({ currentTarget }) =>
                  onChange(feature, currentTarget.checked)
                }
              />
              <p className={s.text}>{text}</p>
              {today ? (
                <p className={s.now}>
                  {today}
                  {feature === "calendar" ? (
                    <>
                      {" "}
                      <Link className={s.link} to={calendarPath(campaignId)}>
                        Zmień w kalendarzu
                      </Link>
                    </>
                  ) : null}
                </p>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
