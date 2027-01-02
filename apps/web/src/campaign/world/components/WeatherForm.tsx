/**
 * Why: the GM picks the weather by its picture, or makes their own (a name, an icon, a colour).
 * Every choice is saved at once and the name while it is written, so there is no button;
 * Enter in the name closes the editor (`onDone`).
 * Use in: WorldStrip, in the popover of the weather. Keep out: sending (callers pass `onSet`) and any effect on numbers.
 */
import { TextInput } from "@/ui";
import {
  MAX_WEATHER_NAME,
  type Mark,
  WEATHER_ICONS,
  WEATHER_KINDS,
  type Weather,
  type WeatherKind,
} from "@wrpg/campaign";
import { Ban } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { WEATHER_NAMES } from "../worldText";
import { MarkPicker } from "./MarkPicker";
import s from "./WeatherForm.module.css";
import { WeatherScene } from "./WeatherScene";

/** The name is saved this long after the last letter. */
const NAME_PAUSE_MS = 500;

type Choice = WeatherKind | "custom" | "none";

export function WeatherForm({
  weather,
  isNight = false,
  onSet,
  onDone,
}: {
  weather: Weather | undefined;
  isNight?: boolean;
  onSet: (weather: Weather | null) => void;
  onDone: () => void;
}) {
  const own = weather?.kind === "custom" ? weather : undefined;
  const group = useId();
  const [choice, setChoice] = useState<Choice>(weather?.kind ?? "none");
  const [name, setName] = useState(own?.name ?? "");
  const [mark, setMark] = useState<Mark>(
    own
      ? { icon: own.icon, color: own.color }
      : { icon: "sparkles", color: "purple" },
  );
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** The weather with the name being written. */
  const unsaved = useRef<Weather>(undefined);
  const send = useRef(onSet);
  send.current = onSet;

  const flush = () => {
    clearTimeout(timer.current);
    if (unsaved.current) send.current(unsaved.current);
    unsaved.current = undefined;
  };
  // Closed in the middle of a word: the name is kept.
  const flushOnClose = useRef(flush);
  useEffect(() => () => flushOnClose.current(), []);

  const save = (to: Choice, look = mark) => {
    clearTimeout(timer.current);
    unsaved.current = undefined;
    if (to === "none") return onSet(null);
    onSet(
      to === "custom" ? { kind: to, name: name.trim(), ...look } : { kind: to },
    );
  };
  const tile = (value: Choice, label: string, picture: ReactNode) => (
    <label key={value} className={s.tile}>
      <input
        type="radio"
        name={group}
        checked={choice === value}
        onChange={() => {
          setChoice(value);
          save(value);
        }}
      />
      {picture}
      <span className={s.name}>{label}</span>
    </label>
  );
  return (
    <div className={s.form}>
      <div className={s.tiles} role="radiogroup" aria-label="Pogoda">
        {WEATHER_KINDS.map((kind) =>
          tile(
            kind,
            WEATHER_NAMES[kind],
            <WeatherScene
              look={{ kind }}
              isNight={isNight}
              className={s.sky}
            />,
          ),
        )}
        {tile(
          "custom",
          "Własna",
          <WeatherScene
            look={{ kind: "custom", name, ...mark }}
            className={s.sky}
          />,
        )}
        {tile(
          "none",
          "Bez pogody",
          <span className={s.none}>
            <Ban size={22} aria-hidden />
          </span>,
        )}
      </div>
      {choice === "custom" ? (
        <>
          <TextInput
            label="Nazwa"
            placeholder="np. Deszcz popiołu"
            maxLength={MAX_WEATHER_NAME}
            value={name}
            onChange={({ currentTarget: { value } }) => {
              setName(value);
              unsaved.current = { kind: "custom", name: value.trim(), ...mark };
              clearTimeout(timer.current);
              timer.current = setTimeout(flush, NAME_PAUSE_MS);
            }}
            onKeyDown={(event) => {
              if (event.key !== "Enter") return;
              // Focus goes back to the trigger: the same Enter must not press it.
              event.preventDefault();
              onDone();
            }}
          />
          <MarkPicker
            mark={mark}
            icons={WEATHER_ICONS}
            onChange={(to) => {
              setMark(to);
              save("custom", to);
            }}
          />
        </>
      ) : null}
    </div>
  );
}
