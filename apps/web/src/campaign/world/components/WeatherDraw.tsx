/**
 * Why: the GM lets chance pick the weather. They say where the heroes are (LandPicker) and get that land's chances: a bar under every
 * weather's picture, pulled to change it; a click on the picture turns the weather off and on. The sky on top is painted from the
 * same shares. Drawing sends away what has no chance, then the light runs over the lamps, slows down and stops on the drawn one,
 * whose sky takes the whole picture. Nothing is saved until "OK"; it can be drawn again.
 * Use in: WorldStrip, opened from the editor of the weather. Keep out: the draw and the remembered chances (weatherOdds.ts),
 * sending (callers pass `onSet`), sliding of the lamps (lampMotion.ts).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { lessMotion } from "@/lib/lessMotion";
import { Button, PlainButton } from "@/ui";
import { WEATHER_KINDS, type Weather, type WeatherKind } from "@wrpg/campaign";
import { Ban, Dices, Plus, RotateCcw } from "lucide-react";
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  MAX_ODDS,
  type OddsBook,
  changeOdds,
  currentOdds,
  drawWeather,
  lampPath,
  landOdds,
  landOf,
  percentsOf,
  readBook,
  rememberBook,
  resetLand,
} from "../weatherOdds";
import { WEATHER_NAMES, WEATHER_QUIPS } from "../worldText";
import { LandPicker } from "./LandPicker";
import s from "./WeatherDraw.module.css";
import { WeatherScene } from "./WeatherScene";
import {
  LEAVE_MS,
  SLIDE_MS,
  fadeLamps,
  seeLamps,
  slideLamps,
} from "./lampMotion";

/** A weather turned on that the land does not have and the GM never set. */
const NEW_ODDS = MAX_ODDS / 4;
const FAST_MS = 65;
const SLOW_MS = 430;
/** How often the light seems to stop one lamp too early, and for how long. */
const FALSE_STOP_CHANCE = 0.35;
const FALSE_STOP_MS = 1100;
const BEFORE_RESULT_MS = 450;

type Phase = "ready" | "running" | "falseStop" | "drawn";

export function WeatherDraw({
  campaignId,
  isNight = false,
  onSet,
  onClose,
}: {
  campaignId: string;
  isNight?: boolean;
  onSet: (weather: Weather) => void;
  onClose: () => void;
}) {
  const [book, setBook] = useState(() => readBook(campaignId));
  const [phase, setPhase] = useState<Phase>("ready");
  const [lit, setLit] = useState<WeatherKind>();
  /** What has no chance is out of the way while the light runs. */
  const [onlyPossible, setOnlyPossible] = useState(false);
  const lamps = useRef<HTMLDivElement>(null);
  const seen = useRef<ReturnType<typeof seeLamps>>(undefined);
  /** The chance a weather had before it was turned off. */
  const before = useRef<Partial<Record<WeatherKind, number>>>({});
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const showOnlyPossible = (only: boolean) => {
    if (lamps.current) seen.current = seeLamps(lamps.current);
    setOnlyPossible(only);
  };
  // biome-ignore lint/correctness/useExhaustiveDependencies: the lamps have just left or come back
  useLayoutEffect(() => {
    if (lamps.current && seen.current) slideLamps(lamps.current, seen.current);
    seen.current = undefined;
  }, [onlyPossible]);

  const odds = currentOdds(book);
  const percents = percentsOf(odds);
  const isRunning = phase === "running" || phase === "falseStop";
  const drawn = phase === "drawn" ? lit : undefined;
  const canDraw = WEATHER_KINDS.some((kind) => odds[kind] > 0);

  const change = (next: OddsBook) => {
    setBook(next);
    rememberBook(campaignId, next);
    // The sky shows the chances again.
    setPhase("ready");
  };
  const setChance = (kind: WeatherKind, value: number) =>
    change(changeOdds(book, { ...odds, [kind]: value }));
  const toggle = (kind: WeatherKind) => {
    if (odds[kind]) before.current[kind] = odds[kind];
    setChance(
      kind,
      odds[kind]
        ? 0
        : before.current[kind] || landOdds(landOf(book.land))[kind] || NEW_ODDS,
    );
  };
  const draw = () => {
    const winner = drawWeather(odds);
    if (!winner || isRunning) return;
    if (lessMotion()) {
      setLit(winner);
      setPhase("drawn");
      return;
    }
    const path = lampPath(odds, winner);
    const last = path.length - 1;
    const stopsEarly = last > 0 && Math.random() < FALSE_STOP_CHANCE;
    const light = (at: number) => {
      setLit(path[at]);
      const isFalseStop = stopsEarly && at === last - 1;
      setPhase(isFalseStop ? "falseStop" : "running");
      if (at === last)
        timer.current = setTimeout(() => {
          setPhase("drawn");
          showOnlyPossible(false);
        }, BEFORE_RESULT_MS);
      else
        timer.current = setTimeout(
          () => light(at + 1),
          isFalseStop
            ? FALSE_STOP_MS
            : FAST_MS + (SLOW_MS - FAST_MS) * (at / last) ** 3,
        );
    };
    setLit(undefined);
    setPhase("running");
    const box = lamps.current;
    if (!box || WEATHER_KINDS.every((kind) => odds[kind] > 0)) return light(0);
    // As tall as before: two rows of lamps on a phone may become one.
    box.style.minHeight = `${box.offsetHeight}px`;
    fadeLamps(box);
    timer.current = setTimeout(() => {
      showOnlyPossible(true);
      timer.current = setTimeout(() => light(0), SLIDE_MS);
    }, LEAVE_MS);
  };

  const title = drawn
    ? WEATHER_NAMES[drawn]
    : phase === "falseStop"
      ? "Już? Nie, jeszcze nie…"
      : isRunning
        ? "Żywioły się naradzają…"
        : "Co przyniesie niebo?";
  const hint = drawn
    ? WEATHER_QUIPS[drawn]
    : isRunning
      ? "Proszę nie poganiać żywiołów."
      : canDraw
        ? "Przeciągnij słupek, aby zmienić szansę. Kliknij obrazek, aby wyłączyć pogodę."
        : "Daj szansę choć jednej pogodzie.";

  return (
    <ResponsiveDialog
      opened
      onClose={onClose}
      title="Losowanie pogody"
      size="lg"
      footer={
        <>
          <Button variant="default" onClick={onClose}>
            Anuluj
          </Button>
          {/* Never `disabled` while the light runs: it would lose the focus, and Esc with it. */}
          <Button
            variant={drawn ? "light" : "filled"}
            leftSection={<Dices size={16} />}
            disabled={!canDraw}
            aria-disabled={isRunning || undefined}
            onClick={draw}
          >
            {drawn ? "Losuj ponownie" : "Losuj"}
          </Button>
          {drawn ? (
            <Button
              onClick={() => {
                onSet({ kind: drawn });
                onClose();
              }}
            >
              OK
            </Button>
          ) : null}
        </>
      }
    >
      <div className={s.draw} data-phase={phase}>
        <div className={s.place}>
          <LandPicker
            book={book}
            disabled={isRunning}
            onPick={(land) => {
              before.current = {};
              change({ ...book, land });
            }}
            onResetAll={() => change({ ...book, changed: {} })}
          />
          <Button
            variant="default"
            leftSection={<RotateCcw size={16} />}
            disabled={!book.changed[book.land] || isRunning}
            onClick={() => change(resetLand(book))}
          >
            Przywróć
          </Button>
        </div>
        <div className={s.sky}>
          {WEATHER_KINDS.map((kind) => (
            <span
              key={kind}
              className={s.slice}
              style={{
                flexGrow: drawn ? (kind === drawn ? 100 : 0) : percents[kind],
              }}
            >
              <WeatherScene
                look={{ kind }}
                isNight={isNight}
                className={s.sliceScene}
              />
            </span>
          ))}
          <div className={s.words} data-surface="night" aria-live="polite">
            <strong className={s.title}>{title}</strong>
            <span>{hint}</span>
          </div>
        </div>
        <div ref={lamps} className={s.lamps}>
          {WEATHER_KINDS.map((kind) => {
            const isOn = odds[kind] > 0;
            return (
              <div
                key={kind}
                className={s.lamp}
                hidden={onlyPossible && !isOn}
                data-lit={(phase !== "ready" && lit === kind) || undefined}
                data-off={!isOn || undefined}
                style={
                  {
                    "--fill": odds[kind] / MAX_ODDS,
                    "--bar": `var(--sky-${kind})`,
                  } as CSSProperties
                }
              >
                <PlainButton
                  className={s.picture}
                  aria-pressed={isOn}
                  aria-disabled={isRunning || undefined}
                  onClick={() => {
                    if (!isRunning) toggle(kind);
                  }}
                >
                  <span className={s.scene}>
                    <WeatherScene
                      look={{ kind }}
                      isNight={isNight}
                      className={s.painting}
                    />
                    <span className={s.switch}>
                      {isOn ? (
                        <Ban size={22} aria-hidden />
                      ) : (
                        <Plus size={22} aria-hidden />
                      )}
                    </span>
                  </span>
                  <span className={s.name}>{WEATHER_NAMES[kind]}</span>
                </PlainButton>
                <span className={s.track}>
                  <span className={s.fill}>
                    <span className={s.percent}>{percents[kind]}%</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={MAX_ODDS}
                    value={odds[kind]}
                    disabled={isRunning}
                    aria-label={`Szansa: ${WEATHER_NAMES[kind]}`}
                    aria-valuetext={`${percents[kind]}%`}
                    onChange={({ currentTarget }) =>
                      setChance(kind, Number(currentTarget.value))
                    }
                  />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </ResponsiveDialog>
  );
}
