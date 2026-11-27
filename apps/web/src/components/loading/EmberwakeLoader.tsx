// Use for route or section loading states. The startup HTML uses the same SVG before React mounts.
import emberwake from "../../assets/emberwake.svg";
import classes from "./EmberwakeLoader.module.css";

export function EmberwakeLoader({
  label,
  compact = false,
}: { label: string; compact?: boolean }) {
  return (
    <output className={classes.loader} data-compact={compact}>
      <img src={emberwake} alt="" width="144" height="144" />
      <span className={classes.label}>{label}</span>
    </output>
  );
}
