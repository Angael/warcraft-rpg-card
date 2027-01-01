/**
 * Why: the GM picks the weather by its picture, or makes their own (a name, an icon, a colour), and may say what it does.
 * Use in: WorldStrip, in the popover of the weather. Keep out: sending (callers pass `onSet`) and any effect on numbers.
 */
import { Button, TextInput } from "@/ui";
import {
  MAX_WEATHER_NAME,
  MAX_WEATHER_NOTE,
  type Mark,
  WEATHER_KINDS,
  type Weather,
  type WeatherKind,
} from "@wrpg/campaign";
import { Ban } from "lucide-react";
import { type FormEvent, type ReactNode, useId, useState } from "react";
import { WEATHER_NAMES } from "../worldText";
import { MarkPicker } from "./MarkPicker";
import s from "./WeatherForm.module.css";
import { WeatherScene } from "./WeatherScene";

type Choice = WeatherKind | "custom" | "none";

export function WeatherForm({
  weather,
  isNight = false,
  onSet,
}: {
  weather: Weather | undefined;
  isNight?: boolean;
  onSet: (weather: Weather | null) => void;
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
  const [note, setNote] = useState(weather?.note ?? "");
  const isNameless = choice === "custom" && !name.trim();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (choice === "none") return onSet(null);
    if (isNameless) return;
    const words = note.trim() ? { note: note.trim() } : {};
    onSet(
      choice === "custom"
        ? { kind: choice, name: name.trim(), ...mark, ...words }
        : { kind: choice, ...words },
    );
  };
  const tile = (value: Choice, label: string, picture: ReactNode) => (
    <label key={value} className={s.tile}>
      <input
        type="radio"
        name={group}
        checked={choice === value}
        onChange={() => setChoice(value)}
      />
      {picture}
      <span className={s.name}>{label}</span>
    </label>
  );
  return (
    <form className={s.form} onSubmit={submit}>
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
            onChange={({ currentTarget }) => setName(currentTarget.value)}
          />
          <MarkPicker mark={mark} onChange={setMark} />
        </>
      ) : null}
      {choice === "none" ? null : (
        <TextInput
          label="Skutki"
          placeholder="np. ślady zmywa deszcz"
          maxLength={MAX_WEATHER_NOTE}
          value={note}
          onChange={({ currentTarget }) => setNote(currentTarget.value)}
        />
      )}
      <Button type="submit" fullWidth disabled={isNameless}>
        {choice === "none" ? "Zostaw bez pogody" : "Ustaw pogodę"}
      </Button>
    </form>
  );
}
