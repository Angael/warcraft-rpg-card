/**
 * Why: the GM lets chance pick the weather. They say where the heroes are (LandPicker) and get that land's chances: a bar under every
 * weather's picture, pulled to change it; a click on the picture turns the weather off and on. The sky on top is painted from the
 * same shares. Drawing sends away what has no chance and turns the reel (WeatherReel) in place of the sky, the same one the players watch in
 * their corner (WeatherDock); the picture under its pointer lights up. Drawn quietly ("Po cichu"), they see nothing but
 * the new weather. Nothing is saved until "OK"; it can be drawn again.
 * Use in: WorldStrip, opened from the editor of the weather. Keep out: the draw and the remembered chances (weatherOdds.ts),
 * sending (callers pass `onSend`), sliding of the lamps (lampMotion.ts).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { lessMotion } from "@/lib/lessMotion";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { Button, PlainButton, SplitButton } from "@/ui";
import {
  type CampaignAction,
  MAX_SPIN_SEED,
  WEATHER_KINDS,
  type WeatherKind,
  type WeatherSpin,
  newEventId,
} from "@wrpg/campaign";
import { Ban, Dices, EyeOff, Plus, RotateCcw } from "lucide-react";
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
  landOdds,
  landOf,
  percentsOf,
  readBook,
  rememberBook,
  resetLand,
} from "../weatherOdds";
import { WEATHER_NAMES } from "../worldText";
import { LandPicker } from "./LandPicker";
import s from "./WeatherDraw.module.css";
import { SkyWords, WeatherReel } from "./WeatherReel";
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
/** What has no chance leaves before the reel starts. */
const REEL_DELAY_MS = LEAVE_MS + SLIDE_MS;

type Phase = "ready" | "running" | "drawn";

export function WeatherDraw({
  campaignId,
  isNight = false,
  onSend,
  onClose,
}: {
  campaignId: string;
  isNight?: boolean;
  /** A draw that is not quiet is shown to the players too; the weather changes with "OK". */
  onSend: (action: CampaignAction) => void;
  onClose: () => void;
}) {
  const [book, setBook] = useState(() => readBook(campaignId));
  const [phase, setPhase] = useState<Phase>("ready");
  const [spin, setSpin] = useState<WeatherSpin>();
  /** The players are watching this draw. */
  const [isShown, setIsShown] = useState(false);
  const isPhone = useMediaQuery("(max-width: 640px)");
  const [lit, setLit] = useState<WeatherKind>();
  /** What has no chance is out of the way while the reel turns. */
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
  const isRunning = phase === "running";
  const drawn = phase === "drawn" ? spin?.kind : undefined;
  const canDraw = WEATHER_KINDS.some((kind) => odds[kind] > 0);

  /** The players' reel goes away with the GM's. */
  const giveUp = () => {
    if (isShown) onSend({ type: "stopWeatherSpin" });
    setIsShown(false);
    setSpin(undefined);
  };
  const close = () => {
    giveUp();
    onClose();
  };
  const change = (next: OddsBook) => {
    giveUp();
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
  const draw = (isQuiet: boolean) => {
    const kind = drawWeather(odds);
    if (!kind || isRunning) return;
    const shares: WeatherSpin["shares"] = {};
    // What is so unlikely that it rounds to 0 is still on the reel.
    for (const of of WEATHER_KINDS)
      if (odds[of]) shares[of] = Math.max(1, percents[of]);
    const next: WeatherSpin = {
      id: newEventId(),
      kind,
      shares,
      seed: Math.floor(Math.random() * MAX_SPIN_SEED),
    };
    if (!isQuiet) onSend({ type: "spinWeather", spin: next });
    // What they saw last does not count any more.
    else if (isShown) onSend({ type: "stopWeatherSpin" });
    setIsShown(!isQuiet);
    setSpin(next);
    setLit(undefined);
    setPhase("running");
    const box = lamps.current;
    if (!box || lessMotion() || WEATHER_KINDS.every((of) => odds[of])) return;
    // As tall as before: two rows of lamps on a phone may become one.
    box.style.minHeight = `${box.offsetHeight}px`;
    fadeLamps(box);
    timer.current = setTimeout(() => showOnlyPossible(true), LEAVE_MS);
  };
  const finish = () => {
    clearTimeout(timer.current);
    setLit(spin?.kind);
    setPhase("drawn");
    showOnlyPossible(false);
  };

  return (
    <ResponsiveDialog
      opened
      onClose={close}
      title="Losowanie pogody"
      size="lg"
      footer={
        <>
          <Button variant="default" onClick={close}>
            Anuluj
          </Button>
          <SplitButton
            quiet={drawn !== undefined}
            disabled={!canDraw}
            busy={isRunning}
            actions={[
              {
                label: drawn ? "Losuj ponownie" : "Losuj",
                icon: <Dices size={16} />,
                onClick: () => draw(false),
              },
              {
                label: "Po cichu",
                icon: <EyeOff size={16} />,
                iconOnly: isPhone,
                onClick: () => draw(true),
              },
            ]}
          />
          {drawn ? (
            <Button
              onClick={() => {
                onSend({ type: "setWeather", weather: { kind: drawn } });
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
          {spin ? (
            <WeatherReel
              key={spin.id}
              spin={spin}
              delayMs={REEL_DELAY_MS}
              isNight={isNight}
              onPass={setLit}
              onEnd={finish}
            />
          ) : (
            <>
              {WEATHER_KINDS.map((kind) => (
                <span
                  key={kind}
                  className={s.slice}
                  style={{ flexGrow: percents[kind] }}
                >
                  <WeatherScene
                    look={{ kind }}
                    isNight={isNight}
                    className={s.sliceScene}
                  />
                </span>
              ))}
              <SkyWords title="Co przyniesie niebo?">
                {canDraw
                  ? "Przeciągnij słupek, aby zmienić szansę. Kliknij obrazek, aby wyłączyć pogodę."
                  : "Daj szansę choć jednej pogodzie."}
              </SkyWords>
            </>
          )}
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
