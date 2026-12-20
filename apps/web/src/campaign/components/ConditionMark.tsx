/**
 * Why: how healthy a creature looks to players: a heart in a colour from green to black, no number and no bar.
 * The word is in the tooltip and for screen readers.
 * Use in: ParticipantRow and TurnDock, for creatures whose health players may not read (not allies).
 */
import { Tooltip } from "@/ui";
import { Heart } from "lucide-react";
import type { CSSProperties } from "react";
import { conditionColor, conditionWord } from "../healthCondition";
import s from "./ConditionMark.module.css";

export function ConditionMark({
  condition,
  name,
  size = "md",
}: {
  /** Share of health left, 0–1, as the API rounds it. */
  condition: number;
  name: string;
  size?: "sm" | "md";
}) {
  const word = conditionWord(condition);
  return (
    <Tooltip label={`Stan: ${word.toLowerCase()}. Na oko, bez liczb.`}>
      <span
        className={s.mark}
        data-size={size}
        data-down={condition <= 0 || undefined}
        role="img"
        aria-label={`Stan: ${name}: ${word.toLowerCase()}`}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: opens the tooltip from the keyboard
        tabIndex={0}
        style={{ "--condition": conditionColor(condition) } as CSSProperties}
      >
        <Heart size={size === "sm" ? 16 : 22} />
      </span>
    </Tooltip>
  );
}
