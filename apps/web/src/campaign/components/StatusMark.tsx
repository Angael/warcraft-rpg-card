/**
 * Why: one status on a participant, the same everywhere: a diamond in its colour, the name and the turns
 * left, with the GM's note and the handbook rule on hover, so nobody has to look up what a stun does.
 * Use in: ParticipantRow and FightPanel. `editor` (GM) wraps the mark's button in its editor (StatusPopover).
 */
import { PlainButton, type Tone, Tooltip, toneVar } from "@/ui";
import type { CampaignStatus } from "@wrpg/campaign";
import type { CSSProperties, ReactElement, ReactNode } from "react";
import { statusProgress, statusRule, turnsLabel } from "../statuses";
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
  editor,
}: {
  status: CampaignStatus;
  /** Gets the mark as a button and returns it inside an editor that it opens. */
  editor?: (button: ReactElement) => ReactNode;
}) {
  const rule = statusRule(status);
  const progress = statusProgress(status);
  const left =
    status.turns === null ? undefined : `zostało: ${turnsLabel(status.turns)}`;
  const body = (
    <>
      {status.name}
      {progress ? <span className={s.left}>{progress}</span> : null}
    </>
  );
  return (
    <Tooltip
      title={status.name}
      aside={left ?? "do odwołania"}
      label={status.note || rule}
      footer={status.note ? rule : undefined}
      // The editor owns the button: the hint goes on a span around it.
      wrap={Boolean(editor)}
    >
      {editor ? (
        editor(
          <PlainButton
            className={s.mark}
            style={toneStyle(status.tone)}
            aria-label={`${status.name}: zmień`}
          >
            {body}
          </PlainButton>,
        )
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
