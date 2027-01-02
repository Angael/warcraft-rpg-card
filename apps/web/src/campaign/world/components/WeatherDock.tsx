/**
 * Why: the GM's draw of the weather is a small show for the players too. In the bottom-right corner of whatever page they are on the
 * same reel turns as on the GM's screen; when the GM takes the weather it says so and leaves by itself. It covers nothing, asks
 * nothing, and can be closed.
 * Use in: App, once (`WeatherDock`); `WeatherDockView` is the store-free view for stories.
 * Keep out: the reel (WeatherReel), the GM's controls (WeatherDraw). A GM at work does not see it, as with TurnDock.
 */
import { IconButton } from "@/ui";
import { type WeatherSpin, hasFeature } from "@wrpg/campaign";
import { Dices, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useGmCampaign } from "../../gmPlace";
import { useOwnCampaign } from "../../ownCampaign";
import { partOfDay } from "../worldText";
import s from "./WeatherDock.module.css";
import { WeatherReel } from "./WeatherReel";

/** The card comes in first. Shorter than the GM's own wait: the draw needs a moment to get here. */
const REEL_DELAY_MS = 520;
/** How long the result stays once the GM has taken it, and when they take their time. */
const TAKEN_MS = 4500;
const WAITING_MS = 15_000;
const LEAVE_MS = 300;

export function WeatherDockView({
  spin,
  isTaken,
  isNight,
  onGone,
}: {
  spin: WeatherSpin;
  /** The GM has made it the weather. */
  isTaken: boolean;
  isNight?: boolean;
  onGone: () => void;
}) {
  /** The draw whose reel has stopped; a new one starts over. */
  const [stoppedId, setStoppedId] = useState<string>();
  const [isLeaving, setIsLeaving] = useState(false);
  const isOver = stoppedId === spin.id;
  const gone = useRef(onGone);
  gone.current = onGone;

  // biome-ignore lint/correctness/useExhaustiveDependencies: another draw starts the wait again
  useEffect(() => {
    setIsLeaving(false);
    if (!isOver) return;
    const timer = setTimeout(
      () => setIsLeaving(true),
      isTaken ? TAKEN_MS : WAITING_MS,
    );
    return () => clearTimeout(timer);
  }, [isOver, isTaken, spin.id]);
  useEffect(() => {
    if (!isLeaving) return;
    const timer = setTimeout(() => gone.current(), LEAVE_MS);
    return () => clearTimeout(timer);
  }, [isLeaving]);

  return (
    <aside
      className={s.dock}
      aria-label="Losowanie pogody"
      data-leaving={isLeaving || undefined}
    >
      <header className={s.head}>
        <Dices size={16} aria-hidden />
        <span className={s.what}>
          {!isOver
            ? "Mistrz gry losuje pogodę"
            : isTaken
              ? "Nowa pogoda"
              : "Wylosowano"}
        </span>
        <IconButton
          size="sm"
          tooltip={null}
          aria-label="Zamknij"
          onClick={() => setIsLeaving(true)}
        >
          <X size={14} />
        </IconButton>
      </header>
      <div className={s.window}>
        <WeatherReel
          key={spin.id}
          spin={spin}
          delayMs={REEL_DELAY_MS}
          isNight={isNight}
          onEnd={() => setStoppedId(spin.id)}
        />
      </div>
    </aside>
  );
}

export function WeatherDock() {
  const own = useOwnCampaign();
  const isGm = useGmCampaign() !== null;
  const [shown, setShown] = useState<WeatherSpin | null>(null);
  const known = useRef<{ campaignId?: string; spinId?: string }>({});
  const world = own?.view.state.world;
  const campaignId = own?.view.id;
  const spin = world?.spin;

  // biome-ignore lint/correctness/useExhaustiveDependencies: the draw is known by its id
  useEffect(() => {
    if (!campaignId) return;
    const isNew =
      known.current.campaignId === campaignId &&
      known.current.spinId !== spin?.id;
    const isOther = known.current.campaignId !== campaignId;
    known.current = { campaignId, spinId: spin?.id ?? known.current.spinId };
    // A draw from before this page was opened is over.
    if (isOther) setShown(null);
    else if (spin && isNew) setShown(spin);
  }, [campaignId, spin?.id]);

  // The GM gave it up, or chose another weather.
  const isGivenUp = spin?.id !== shown?.id;
  if (!shown || isGivenUp || isGm || !hasFeature(world, "weather")) return null;
  return (
    <WeatherDockView
      spin={shown}
      isTaken={spin?.taken === true}
      isNight={
        world !== undefined &&
        hasFeature(world, "time") &&
        partOfDay(world.minute) === "night"
      }
      onGone={() => setShown(null)}
    />
  );
}
