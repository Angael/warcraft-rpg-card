/**
 * Why: the draw of the weather as a slot machine: painted skies run under a pointer, slow down and stop, and the drawn one opens over
 * the whole window with its name. The same draw looks and runs the same everywhere, only the size differs (the parent gives it).
 * Use in: WeatherDraw (the GM) and WeatherDock (the players); a new draw is a new `key`. Keep out: the order of the tiles and the
 * speed (weatherReel.ts), what comes before and after the draw.
 */
import { lessMotion } from "@/lib/lessMotion";
import type { WeatherKind, WeatherSpin } from "@wrpg/campaign";
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { SPIN_MS, reelOf } from "../weatherReel";
import { WEATHER_NAMES, WEATHER_QUIPS } from "../worldText";
import s from "./WeatherReel.module.css";
import { WeatherScene } from "./WeatherScene";

/** Words over the bottom of a painted sky. */
export function SkyWords({
  title,
  children,
}: { title: string; children: ReactNode }) {
  return (
    <div className={s.words} data-surface="night">
      <strong className={s.title}>{title}</strong>
      <span>{children}</span>
    </div>
  );
}

export function WeatherReel({
  spin,
  delayMs,
  isNight = false,
  onPass,
  onEnd,
}: {
  spin: WeatherSpin;
  /** It stands still for so long first. */
  delayMs: number;
  isNight?: boolean;
  /** Another tile is under the pointer. */
  onPass?: (kind: WeatherKind) => void;
  onEnd?: () => void;
}) {
  const [isOver, setIsOver] = useState(lessMotion);
  const strip = useRef<HTMLDivElement>(null);
  const reel = useMemo(() => reelOf(spin), [spin]);
  const calls = useRef({ onPass, onEnd });
  calls.current = { onPass, onEnd };

  // biome-ignore lint/correctness/useExhaustiveDependencies: runs once, a new draw is a new reel
  useEffect(() => {
    if (isOver) {
      calls.current.onEnd?.();
      return;
    }
    const start = performance.now() + delayMs;
    let frame = 0;
    let passed = -1;
    const move = () => {
      const at = reel.at(performance.now() - start);
      if (strip.current)
        strip.current.style.transform = `translateX(calc(var(--tile) * ${-at - 0.5}))`;
      const under = Math.round(at);
      const kind = reel.tiles[under];
      if (under !== passed && kind && performance.now() > start) {
        passed = under;
        calls.current.onPass?.(kind);
      }
      frame = requestAnimationFrame(move);
    };
    move();
    // Not from the frames: they stand still while the page is hidden.
    const end = setTimeout(() => {
      cancelAnimationFrame(frame);
      setIsOver(true);
      calls.current.onEnd?.();
    }, delayMs + SPIN_MS);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(end);
    };
  }, []);

  return (
    <div className={s.window} data-over={isOver || undefined}>
      <div ref={strip} className={s.strip} aria-hidden>
        {reel.tiles.map((kind, i) => (
          <span key={i} className={s.tile}>
            <WeatherScene
              look={{ kind }}
              isNight={isNight}
              className={s.scene}
            />
          </span>
        ))}
      </div>
      <span className={s.pointer} aria-hidden />
      <div aria-live="polite">
        {isOver ? (
          <div className={s.result}>
            <WeatherScene
              look={{ kind: spin.kind }}
              isNight={isNight}
              className={s.scene}
            />
            <SkyWords title={WEATHER_NAMES[spin.kind]}>
              {WEATHER_QUIPS[spin.kind]}
            </SkyWords>
          </div>
        ) : null}
      </div>
    </div>
  );
}
