/**
 * Why: the square picture of a participant: the character's own image or its race art, and for the GM's
 * creatures an icon that tells an enemy (skull) from an NPC (person). With `onToggleKind` (GM) the creature's
 * picture is the button that switches between the two.
 * Use in: ParticipantRow and the campaign settings.
 */
import { RACE_ART } from "@/components/shared/handbookArt";
import type { Character } from "@/types/character";
import { isRaceId } from "@/types/enums";
import { PlainButton, Tooltip } from "@/ui";
import { Skull, UserRound } from "lucide-react";
import s from "./Portrait.module.css";

export function CharacterPortrait({
  name,
  character,
}: {
  name: string;
  /** Absent until its save is downloaded. */
  character?: Character;
}) {
  const raceId = character?.raceId;
  const src =
    character?.characterImageUrl ||
    (raceId && isRaceId(raceId) ? RACE_ART[raceId].src : "");
  return (
    <span className={s.portrait} aria-hidden>
      {src ? (
        <img src={src} alt="" loading="lazy" />
      ) : (
        name.charAt(0).toUpperCase()
      )}
    </span>
  );
}

const KINDS = {
  enemy: { label: "Wróg", icon: Skull, other: "NPC" },
  npc: { label: "NPC", icon: UserRound, other: "wroga" },
} as const;

export function CreaturePortrait({
  name,
  kind,
  onToggleKind,
}: {
  name: string;
  kind: keyof typeof KINDS;
  onToggleKind?: () => void;
}) {
  const { label, icon: Icon, other } = KINDS[kind];
  const hint = onToggleKind
    ? `${label}. Kliknij, aby zmienić na ${other}`
    : label;
  return (
    <Tooltip label={hint}>
      {onToggleKind ? (
        <PlainButton
          className={s.portrait}
          data-kind={kind}
          aria-label={`${name}: ${label}, zmień na ${other}`}
          onClick={onToggleKind}
        >
          <Icon size={22} />
        </PlainButton>
      ) : (
        <span
          className={s.portrait}
          data-kind={kind}
          role="img"
          aria-label={label}
        >
          <Icon size={22} />
        </span>
      )}
    </Tooltip>
  );
}
