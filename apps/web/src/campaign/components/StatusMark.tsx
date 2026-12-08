/**
 * Why: one status on a participant, the same everywhere: a diamond in its colour, the name and the turns
 * left, with the GM's note and the handbook rule on hover, so nobody has to look up what a stun does.
 * Use in: ParticipantRow and CombatStrip. `onClick` (GM) opens its editor.
 */
import { PlainButton, type Tone, Tooltip, toneVar } from "@/ui";
import type { CampaignStatus } from "@wrpg/campaign";
import type { CSSProperties, ReactNode } from "react";
import { statusRule, turnsLabel } from "../statuses";
import s from "./StatusMark.module.css";

const toneStyle = (tone: Tone) =>
  ({ "--mark-tone": toneVar(tone) }) as CSSProperties;

/** A condition the app works out itself (no turns, nothing to edit). */
export function ConditionMark({
  tone,
  children,
}: { tone: Tone; children: ReactNode }) {
  return (
    <span className={s.mark} style={toneStyle(tone)}>
      {children}
    </span>
  );
}

export function StatusMark({
  status,
  onClick,
}: {
  status: CampaignStatus;
  onClick?: () => void;
}) {
  const rule = statusRule(status);
  const left = status.turns === null ? undefined : turnsLabel(status.turns);
  const body = (
    <>
      {status.name}
      {left ? <span className={s.left}>{left}</span> : null}
    </>
  );
  return (
    <Tooltip
      title={status.name}
      aside={left ?? "do odwołania"}
      label={status.note || rule}
      footer={status.note ? rule : undefined}
    >
      {onClick ? (
        <PlainButton
          className={s.mark}
          style={toneStyle(status.tone)}
          onClick={onClick}
          aria-label={`${status.name}: zmień`}
        >
          {body}
        </PlainButton>
      ) : (
        // biome-ignore lint/a11y/noNoninteractiveTabindex: opens the tooltip from the keyboard
        <span className={s.mark} style={toneStyle(status.tone)} tabIndex={0}>
          {body}
        </span>
      )}
    </Tooltip>
  );
}

/** Statuses that ran out at the end of the holder's last turn. */
export function EndedStatuses({ names }: { names: readonly string[] }) {
  return names.map((name) => (
    <span key={name} className={s.ended}>
      Minęło: {name}
    </span>
  ));
}
