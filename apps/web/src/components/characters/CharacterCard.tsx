/**
 * Why: a character as a small banner card (picking one to join a campaign): art strip (the cover of its campaign, else the class art), portrait (own picture, else the
 * race portrait, else the initial), class crest, name, race · class and the campaign it plays in. Clicking it opens / loads
 * the character; cloud saves can be exported and deleted from the corner.
 * Use in: JoinCampaignPage, AdminPage.
 * Keep out: loading/import logic; callers pass `onSelect` / `onDelete` / `onExport`.
 */
import {
  RACE_ART,
  classArt,
  classEmblem,
} from "@/components/shared/handbookArt";
import { isClassId, isRaceId } from "@/types/enums";
import { Badge, IconButton, PlainButton } from "@/ui";
import { Download, Loader2, ScrollText, Swords, Trash2 } from "lucide-react";
import s from "./CharacterCard.module.css";
import { type CharacterRowProps, characterSubtitle } from "./CharacterRow";

export function CharacterCard({
  name,
  raceId,
  classId,
  imageUrl,
  campaign,
  campaignCoverUrl,
  campaignInCombat,
  isCurrent,
  isLoading,
  disabled,
  onSelect,
  onDelete,
  onExport,
}: CharacterRowProps) {
  const cls = classId && isClassId(classId) ? classId : undefined;
  const race = raceId && isRaceId(raceId) ? raceId : undefined;
  const portrait = imageUrl || (race ? RACE_ART[race].src : "");
  const displayName = name || "Nowy Bohater";
  const bannerSrc = campaignCoverUrl || (cls ? classArt(cls) : "");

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
          {bannerSrc ? (
            <img
              className={s.bannerImg}
              src={bannerSrc}
              alt=""
              loading="eager"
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
              loading="eager"
            />
          ) : null}
        </span>
        <span className={s.portrait} aria-hidden="true">
          {portrait ? (
            <img src={portrait} alt="" loading="eager" />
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
          {campaign ? (
            <span className={s.campaign}>
              <ScrollText size={12} aria-hidden />
              <span className={s.campaignName}>Kampania: {campaign}</span>
              {campaignInCombat ? (
                <Badge
                  size="xs"
                  tone="danger"
                  leftSection={<Swords size={11} />}
                >
                  Walka
                </Badge>
              ) : null}
            </span>
          ) : null}
        </span>
        {isLoading ? (
          <span className={s.loading}>
            <Loader2 size={22} className={s.spin} />
          </span>
        ) : null}
      </PlainButton>
      {(onExport || onDelete) && !isLoading ? (
        <div className={s.actions}>
          {onDelete ? (
            <IconButton
              size="md"
              variant="subtle"
              tone="danger"
              className={s.delete}
              onClick={onDelete}
              aria-label={`Usuń ${displayName}`}
              tooltip="Usuń postać"
            >
              <Trash2 size={14} />
            </IconButton>
          ) : null}
          {onExport ? (
            <IconButton
              size="md"
              variant="subtle"
              onClick={onExport}
              aria-label={`Eksportuj ${displayName} (JSON)`}
              tooltip="Eksportuj postać (JSON)"
              tooltipProps={{ placement: "bottom" }}
            >
              <Download size={14} />
            </IconButton>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
