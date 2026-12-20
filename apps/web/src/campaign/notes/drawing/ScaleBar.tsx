/**
 * Why: a map's scale the way maps show it: a bar as long as a round distance ("20 km") at the current zoom.
 * Use in: the corner of a map in the full-screen viewer, and the GM's scale button (ScaleControl).
 * Keep out: setting the scale (ScaleControl, ScaleGuide).
 */
import { cx } from "@/ui";
import type { NoteMap } from "@wrpg/campaign";
import s from "./ScaleBar.module.css";
import { roundDistance } from "./scale";

export function ScaleBar({
  map,
  scale,
  maxWidth = 120,
  className,
}: {
  map: NoteMap;
  /** The picture's zoom. */
  scale: number;
  maxWidth?: number;
  className?: string;
}) {
  if (!map.perPx) return null;
  const { width, label } = roundDistance(map.perPx / scale, map.unit, maxWidth);
  return (
    <span
      className={cx(s.scale, className)}
      role="img"
      aria-label={`Podziałka: ${label}`}
    >
      <span>{label}</span>
      <span className={s.bar} style={{ width }} />
    </span>
  );
}
