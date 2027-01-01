/**
 * Why: one status on a participant, the same everywhere: a small plate in its colour with the name and the turns
 * gone, like a buff under a unit frame. Hover, focus or tap explains it with the GM's note and the handbook rule, so
 * nobody has to look up what a stun does. For the GM a click opens the same text with the turns to change.
 * Use in: ParticipantRow, FightPanel and the sidebar. `editor` (GM) wraps the mark's button in its editor
 * (StatusPopover). `StatusName` is the bare name in its colour, for lists of statuses to pick from.
 */
import { changedWords, reword } from "@/domain/abilities/changedText";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { signed } from "@/lib/signed";
import type { Character } from "@/types/character";
import { PlainButton, type Tone, Tooltip, cx, toneVar } from "@/ui";
import type { CampaignStatus } from "@wrpg/campaign";
import { ABILITY_TEXT_INDEX, stripLinks } from "@wrpg/handbook";
import {
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  useState,
} from "react";
import { STATUS_LABELS } from "../statusEffects";
import { statusProgress, statusRule, turnsLabel } from "../statuses";
import s from "./StatusMark.module.css";

const toneStyle = (tone: Tone) =>
  ({ "--mark-tone": toneVar(tone) }) as CSSProperties;

/** The name with a diamond in its colour, on no plate. */
export function StatusName({
  tone,
  children,
}: { tone: Tone; children: ReactNode }) {
  return (
    <span className={s.name} style={toneStyle(tone)}>
      {children}
    </span>
  );
}

function RuleMark({
  name,
  text,
  tone,
}: { name: string; text: string; tone: Tone }) {
  return (
    <Tooltip title={name} label={text}>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: opens the tooltip from the keyboard */}
      <span className={s.mark} style={toneStyle(tone)} tabIndex={0}>
        <span className={s.text}>{name}</span>
      </span>
    </Tooltip>
  );
}

/** The stance a character is in, in the words of their own card. */
export function StanceMark({ character }: { character?: Character }) {
  const id = character?.activeStanceId;
  const ability = id && ABILITY_TEXT_INDEX.abilities[id];
  return ability ? (
    <RuleMark
      name={ability.name}
      text={reword(
        stripLinks(ability.text),
        changedWords(deriveCharacter(character), id),
      )}
      tone="info"
    />
  ) : null;
}

/** Health at zero: worked out by the app, so there are no turns and nothing to edit. */
export function UnconsciousMark() {
  return (
    <RuleMark
      name="Nieprzytomność"
      text="Zdrowie spadło do 0. Zniknie, gdy postać odzyska zdrowie."
      tone="danger"
    />
  );
}

export function StatusMark({
  status,
  editor,
}: {
  status: CampaignStatus;
  /** Gets the mark as a button and returns it inside an editor that it opens; says when that opens and closes, so the
   * tooltip never lies over it. */
  editor?: (
    button: ReactElement,
    onOpenChange: (open: boolean) => void,
  ) => ReactNode;
}) {
  const [isEdited, setEdited] = useState(false);
  const rule = statusRule(status);
  const progress = statusProgress(status);
  const left =
    status.turns === null ? undefined : `zostało: ${turnsLabel(status.turns)}`;
  const effect =
    status.effect &&
    `${STATUS_LABELS[status.effect.stat]} ${signed(status.effect.amount)}`;
  const body = (
    <>
      <span className={s.text}>{status.name}</span>
      {effect ? <span className={s.effect}>{effect}</span> : null}
      {progress ? <span className={s.left}>{progress}</span> : null}
    </>
  );
  return (
    <Tooltip
      title={effect ? `${status.name} · ${effect}` : status.name}
      aside={left ?? "do odwołania"}
      label={status.note || rule}
      footer={status.note ? rule : undefined}
      // The editor owns the button: the hint goes on a span around it.
      wrap={Boolean(editor)}
      disabled={isEdited}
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
          setEdited,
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
    <span key={name} className={cx(s.mark, s.ended)}>
      Minęło: {name}
    </span>
  ));
}
