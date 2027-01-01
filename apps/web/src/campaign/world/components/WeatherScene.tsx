/**
 * Why: the weather as a small painted sky over the hills, so it is chosen and recognised by the picture, not by reading. The GM's
 * own weather is its icon on a sky of its colour. At night the same sky is dark, with the moon for the sun.
 * Use in: WeatherForm (tiles) and WorldStrip (small). The parent gives the size. Keep out: names (worldText).
 */
import { cx } from "@/ui";
import type { WeatherKind, WeatherLook } from "@wrpg/campaign";
import type { CSSProperties, ReactNode } from "react";
import s from "./WeatherScene.module.css";
import { MARK_TONES, MarkPicture } from "./WorldIcons";

function Cloud({
  x,
  y,
  scale = 1,
  dark,
  faint,
}: {
  x: number;
  y: number;
  scale?: number;
  dark?: boolean;
  faint?: boolean;
}) {
  return (
    <path
      className={dark ? s.cloudDark : s.cloud}
      opacity={faint ? 0.6 : 0.95}
      transform={`translate(${x} ${y}) scale(${scale})`}
      d="M6 22a8 8 0 0 1 1-16 12 12 0 0 1 22-3 9 9 0 0 1 14 7 6 6 0 0 1-1 12Z"
    />
  );
}
const fall = (
  points: readonly (readonly [number, number])[],
  draw: (x: number, y: number) => string,
) => points.map(([x, y]) => draw(x, y)).join("");
const DROPS = [
  [22, 38],
  [36, 46],
  [50, 37],
  [63, 47],
  [77, 38],
  [90, 46],
  [101, 36],
  [29, 55],
  [70, 57],
] as const;
const FLAKES = [
  [14, 20],
  [30, 34],
  [44, 14],
  [57, 40],
  [68, 22],
  [84, 36],
  [98, 16],
  [108, 42],
  [20, 50],
  [76, 52],
] as const;

const SKIES: Record<WeatherKind, (isNight: boolean) => ReactNode> = {
  clear: (isNight) =>
    isNight ? null : (
      <>
        <circle className={s.sun} cx="84" cy="25" r="20" opacity="0.28" />
        <circle className={s.sun} cx="84" cy="25" r="12" />
      </>
    ),
  clouds: () => (
    <>
      <Cloud x={52} y={6} scale={1.1} faint />
      <Cloud x={12} y={14} scale={1.3} />
    </>
  ),
  fog: () => (
    <path
      className={s.mist}
      d="M-4 22H74M30 32H124M-4 42H92M20 52H124M-4 62H80"
    />
  ),
  rain: () => (
    <>
      <Cloud x={50} y={4} scale={1.25} dark faint />
      <Cloud x={10} y={4} scale={1.4} dark />
      <path className={s.rain} d={fall(DROPS, (x, y) => `M${x} ${y}l-4 10`)} />
    </>
  ),
  storm: () => (
    <>
      <path className={s.bolt} d="M64 22 50 44h10l-6 20 20-27H63l9-15Z" />
      <Cloud x={52} y={2} scale={1.3} dark />
      <Cloud x={8} y={1} scale={1.5} dark />
    </>
  ),
  wind: () => (
    <path
      className={s.gust}
      d="M8 24h62a9 9 0 1 0-8-13M22 36h76a8 8 0 1 1-7 12M6 48h46a6 6 0 1 1-5 9"
    />
  ),
  snow: () => (
    <path className={s.snow} d={fall(FLAKES, (x, y) => `M${x} ${y}h0`)} />
  ),
  frost: () => (
    <path
      className={s.frost}
      d="M60 8v44M41 19l38 22M41 41l38-22M54 11l6 6 6-6M54 49l6-6 6 6M42 26l8-2-2-8M78 34l-8 2 2 8M42 34l8 2-2 8M78 26l-8-2 2-8"
    />
  ),
  heat: () => (
    <>
      <circle className={s.sun} cx="60" cy="36" r="30" opacity="0.3" />
      <circle className={s.sun} cx="60" cy="36" r="20" />
      <path
        className={s.shimmer}
        d="M14 46q6-5 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0M26 54q6-5 12 0t12 0 12 0 12 0 12 0 12 0"
      />
    </>
  ),
  sandstorm: () => (
    <>
      <path
        className={s.dust}
        d="M-4 16q30-10 62 0t66-2M-4 30q34 10 64 0t64 2M-4 44q30-9 60 0t68-1"
      />
      <path className={s.grit} d={fall(FLAKES, (x, y) => `M${x} ${y}h5`)} />
    </>
  ),
};

export function WeatherScene({
  look,
  isNight = false,
  className,
}: { look: WeatherLook; isNight?: boolean; className?: string }) {
  const sky =
    look.kind === "custom"
      ? `linear-gradient(${MARK_TONES[look.color]}, color-mix(in srgb, ${MARK_TONES[look.color]} 45%, var(--sky-cloud)))`
      : `var(--sky-${look.kind})`;
  return (
    <span
      className={cx(s.scene, className)}
      data-night={isNight || undefined}
      style={{ "--sky": sky } as CSSProperties}
      aria-hidden
    >
      <svg
        viewBox="0 0 120 72"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {isNight && (look.kind === "clear" || look.kind === "clouds") ? (
          <>
            <path
              className={s.moon}
              d="M92 10a14 14 0 1 0 8 23A15 15 0 0 1 92 10Z"
            />
            <path
              className={s.stars}
              d="M18 14h0M34 30h0M48 10h0M62 26h0M110 12h0M12 40h0"
            />
          </>
        ) : null}
        <path
          className={s.land}
          opacity="0.6"
          d="M0 62 22 48l16 9 24-15 22 14 16-8 20 11v13H0Z"
        />
        <path className={s.land} d="M0 66q30-10 62-3t58-3v12H0Z" />
        {look.kind === "custom" ? null : SKIES[look.kind](isNight)}
      </svg>
      {look.kind === "custom" ? (
        <span className={s.own}>
          <MarkPicture icon={look.icon} size={30} />
        </span>
      ) : null}
    </span>
  );
}
