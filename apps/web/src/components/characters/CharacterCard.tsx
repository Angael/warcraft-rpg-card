/**
 * Why: a character on the `/` roster as a small banner card: class art strip, portrait (own picture, else the
 * race portrait, else the initial), class crest, name, race · class and last save. Clicking it opens / loads
 * the character; cloud saves can be deleted from the corner.
 * Use in: CharacterRoster. The plain row for pickers (wizard import panels) stays CharacterRow.
 * Keep out: loading/import logic; callers pass `onSelect` / `onDelete`.
 */
import {
  RACE_ART,
  classArt,
  classEmblem,
} from "@/components/shared/handbookArt";
import { storedIdentityId } from "@/domain/save/migrations/identityId";
import { isClassId, isRaceId } from "@/types/enums";
import { Badge, IconButton, PlainButton } from "@/ui";
import { Loader2, Trash2 } from "lucide-react";
import s from "./CharacterCard.module.css";
import { type CharacterRowProps, characterSubtitle } from "./CharacterRow";

const formatSaved = (iso: string) => {
  try {
    return new Date(iso).toLocaleString("pl-PL", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
};

export function CharacterCard({
  name,
  raceId,
  classId,
  imageUrl,
  savedAt,
  isCurrent,
  isLoading,
  disabled,
  onSelect,
  onDelete,
}: CharacterRowProps) {
  const displayClassId = storedIdentityId("classes", classId ?? "");
  const displayRaceId = storedIdentityId("races", raceId ?? "");
  const cls = isClassId(displayClassId) ? displayClassId : undefined;
  const race = isRaceId(displayRaceId) ? displayRaceId : undefined;
  const portrait = imageUrl || (race ? RACE_ART[race].src : "");
  const displayName = name || "Nowy Bohater";

  return (
    <div className={s.card} data-current={isCurrent || undefined}>
      <PlainButton
        className={s.main}
        onClick={onSelect}
        disabled={isLoading || disabled}
        aria-label={
          isCurrent
            ? `${displayName} (aktywna): otwórz kartę`
            : `${displayName}: wybierz`
        }
      >
        <span className={s.banner} aria-hidden="true">
          {cls ? (
            <img
              className={s.bannerImg}
              src={classArt(cls)}
              alt=""
              loading="lazy"
            />
          ) : null}
          {isCurrent ? (
            <Badge size="xs" variant="filled" tone="accent" className={s.badge}>
              aktywna
            </Badge>
          ) : null}
          {cls ? (
            <img
              className={s.crest}
              src={classEmblem(cls)}
              alt=""
              loading="lazy"
            />
          ) : null}
        </span>
        <span className={s.portrait} aria-hidden="true">
          {portrait ? (
            <img src={portrait} alt="" loading="lazy" />
          ) : (
            <span className={s.initial}>
              {(displayName.trim().charAt(0) || "?").toUpperCase()}
            </span>
          )}
        </span>
        <span className={s.body}>
          <span className={s.name}>{displayName}</span>
          <span className={s.sub}>
            {characterSubtitle(raceId, classId) || "—"}
          </span>
          {savedAt ? (
            <span className={s.date}>Zapis: {formatSaved(savedAt)}</span>
          ) : null}
        </span>
        {isLoading ? (
          <span className={s.loading}>
            <Loader2 size={22} className={s.spin} />
          </span>
        ) : null}
      </PlainButton>
      {onDelete && !isLoading ? (
        <IconButton
          size="md"
          variant="subtle"
          tone="danger"
          className={s.delete}
          onClick={onDelete}
          aria-label={`Usuń ${displayName}`}
          tooltip="Usuń z chmury"
        >
          <Trash2 size={14} />
        </IconButton>
      ) : null}
    </div>
  );
}
