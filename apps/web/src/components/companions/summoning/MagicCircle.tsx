/**
 * The summoning circle: rings of runes lying on the floor, turning against each other. Drawn in `currentColor`-like
 * light (`--light` of the ritual); every ring is a layer of its own, so turning them costs no painting.
 * Use in: SummoningRitual.
 */
import { cx } from "@/ui";
import s from "./MagicCircle.module.css";

/** Runes as strokes in a 10 by 16 box: a font with them is not on every machine. */
const RUNES = [
  "M2 0V16M2 3L8 0M2 8L8 5",
  "M2 16V3L8 7V16",
  "M2 0V16M2 4L7 8L2 12",
  "M2 0V16M2 0L8 4M2 5L8 9",
  "M2 0V16M2 0L8 4L2 8L8 16",
  "M8 1L2 8L8 15",
  "M1 1L9 15M9 1L1 15",
  "M2 0V16M8 0V16M2 6L8 10",
  "M5 0V16M1 5L9 11",
  "M5 0V16M5 0L1 5M5 0L9 5",
  "M5 0V16M5 6L1 1M5 6L9 1",
  "M5 1L9 7L5 13L1 7ZM5 13L2 16M5 13L8 16",
] as const;

const point = (angle: number, radius: number) =>
  `${(Math.cos(angle) * radius).toFixed(2)} ${(Math.sin(angle) * radius).toFixed(2)}`;

/** A star of seven points, drawn without lifting the hand. */
const STAR = `M${Array.from({ length: 7 }, (_, i) =>
  point((i * 3 * 2 * Math.PI) / 7 - Math.PI / 2, 62),
).join("L")}Z`;

const TICKS = Array.from({ length: 72 }, (_, i) => {
  const angle = (i * Math.PI) / 36;
  return `M${point(angle, i % 6 ? 94 : 91)}L${point(angle, 97)}`;
}).join("");

export function MagicCircle({ className }: { className?: string }) {
  return (
    <div className={cx(s.floor, className)}>
      <span className={s.glow} />
      <svg className={s.outer} viewBox="-100 -100 200 200" aria-hidden="true">
        <circle r="98" strokeWidth="0.8" />
        <circle r="74" strokeWidth="0.6" />
        <path d={TICKS} strokeWidth="0.7" />
        {[...RUNES, ...RUNES].map((rune, i) => (
          <path
            key={i}
            d={rune}
            strokeWidth="1.5"
            transform={`rotate(${i * 15}) translate(-3.2 -88.5) scale(0.64)`}
          />
        ))}
      </svg>
      <svg className={s.inner} viewBox="-100 -100 200 200" aria-hidden="true">
        <circle r="69" strokeWidth="0.5" />
        <circle r="62" strokeWidth="1.1" />
        <path d={STAR} strokeWidth="1" />
        <circle r="24" strokeWidth="0.8" />
        <circle r="20" strokeWidth="0.4" />
      </svg>
    </div>
  );
}
