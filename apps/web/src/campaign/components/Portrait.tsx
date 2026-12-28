/** Shared campaign portraits. Public handouts replace the creature picture while
 * the kind badge and the GM's kind switch remain available on the board. */
import { characterPicture } from "@/components/shared/handbookArt";
import type { Character } from "@/types/character";
import { PlainButton, Tooltip } from "@/ui";
import { Handshake, type LucideIcon, Skull, UserRound } from "lucide-react";
import { noteThumbUrl } from "../notes/notesApi";
import s from "./Portrait.module.css";

export function CharacterPortrait({
  name,
  character,
}: {
  name: string;
  /** Absent until its save is downloaded. */
  character?: Character;
}) {
  const src = characterPicture(character);
  return (
    <span className={s.portrait} aria-hidden>
      {src ? (
        <img src={src} alt="" loading="eager" />
      ) : (
        name.charAt(0).toUpperCase()
      )}
    </span>
  );
}

const KINDS = {
  ally: { label: "Sojusznik", icon: Handshake, other: "NPC" },
  npc: { label: "NPC", icon: UserRound, other: "wroga" },
  enemy: { label: "Wróg", icon: Skull, other: "sojusznika" },
} as const;

export type CreatureKind = keyof typeof KINDS;
export const KIND_ICONS: Record<CreatureKind, LucideIcon> = {
  ally: Handshake,
  npc: UserRound,
  enemy: Skull,
};

/** Sojusznik → NPC → wróg → sojusznik: what a click on the picture makes of a creature. */
export const nextKind = (kind: CreatureKind): CreatureKind =>
  kind === "ally" ? "npc" : kind === "npc" ? "enemy" : "ally";

export function CreaturePortrait({
  name,
  kind,
  onToggleKind,
  campaignId,
  noteId,
}: {
  name: string;
  kind: CreatureKind;
  campaignId?: string;
  noteId?: string;
  onToggleKind?: () => void;
}) {
  const { label, icon: Icon, other } = KINDS[kind];
  const face =
    campaignId && noteId ? (
      <>
        <img src={noteThumbUrl(campaignId, noteId)} alt="" draggable={false} />
        <span className={s.badge}>
          <Icon size={13} />
        </span>
      </>
    ) : (
      <Icon size={22} />
    );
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
          {face}
        </PlainButton>
      ) : (
        <span
          className={s.portrait}
          data-kind={kind}
          role="img"
          aria-label={label}
        >
          {face}
        </span>
      )}
    </Tooltip>
  );
}
