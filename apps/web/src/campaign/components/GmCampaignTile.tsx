/**
 * Why: a campaign the user runs, as a tile among their characters in the home "Twoje gry" grid. It is a
 * sibling of CharacterCard (same frame, banner, mark-in-the-portrait-slot, name, sub line and role line), so it
 * shares that card's styles; the role line says "Mistrz gry" and a combat badge shows a fight.
 * Use in: GamesRoster (home). The `/campaigns` list uses CampaignCard.
 */
import s from "@/components/characters/CharacterCard.module.css";
import { Badge, PlainButton, cx } from "@/ui";
import type { CampaignSummary } from "@wrpg/campaign";
import { Crown, Swords } from "lucide-react";

const charactersLabel = (count: number) =>
  count === 0
    ? "Brak postaci"
    : count === 1
      ? "1 postać"
      : `Postacie: ${count}`;

export function GmCampaignTile({
  campaign,
  onOpen,
}: {
  campaign: Pick<CampaignSummary, "name" | "characterCount" | "inCombat">;
  onOpen: () => void;
}) {
  return (
    <div className={s.card}>
      <PlainButton
        className={s.main}
        onClick={onOpen}
        aria-label={`${campaign.name} (mistrz gry): otwórz kampanię`}
      >
        <span className={cx(s.banner, s.gmBanner)} aria-hidden="true" />
        <span className={s.portrait} aria-hidden="true">
          <span className={s.gmMark}>
            <Crown size={28} />
          </span>
        </span>
        <span className={s.body}>
          <span className={s.name}>{campaign.name}</span>
          <span className={s.sub}>
            {charactersLabel(campaign.characterCount)}
          </span>
          <span className={cx(s.campaign, s.role)}>
            <Crown size={13} aria-hidden />
            <span className={s.campaignName}>Mistrz gry</span>
            {campaign.inCombat ? (
              <Badge
                size="xs"
                tone="danger"
                className={s.combat}
                leftSection={<Swords size={11} />}
              >
                Walka
              </Badge>
            ) : null}
          </span>
        </span>
      </PlainButton>
    </div>
  );
}
