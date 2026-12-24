/**
 * Why: the page right after creating a campaign, `/campaigns/:id/start`. A new campaign is empty until players come,
 * so the one next step is the invite link: shown big, with copy (or share on a phone). "Później" goes on to the
 * campaign; the link stays in the campaign's settings.
 * Use in: App route, reached from NewCampaignDialog. Keep out: the campaign itself (CampaignPage).
 */
import {
  CopyInviteButton,
  inviteLink,
} from "@/campaign/components/CopyInviteButton";
import { HERO_ART } from "@/components/shared/handbookArt";
import { Button } from "@/ui";
import type { CampaignView } from "@wrpg/campaign";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";
import { LiveCampaignGate } from "./CampaignGate";
import s from "./CampaignStartPage.module.css";

/** The page's look, without loading: for stories. */
export function CampaignStart({
  view,
  onLater,
}: {
  view: Pick<CampaignView, "name" | "coverUrl" | "inviteCode">;
  onLater: () => void;
}) {
  return (
    <main className={s.page}>
      <section className={s.card} aria-labelledby="start-title">
        <img className={s.art} src={view.coverUrl ?? HERO_ART[0]} alt="" />
        <div className={s.scrim} />
        <div className={s.content}>
          <p className={s.kicker}>Kampania gotowa</p>
          <h1 id="start-title" className={s.title}>
            {view.name}
          </h1>
          <p className={s.lead}>
            Wyślij graczom ten link. Wybiorą albo stworzą postać i od razu
            usiądą przy twoim stole.
          </p>
          {view.inviteCode ? (
            <div className={s.invite}>
              <code className={s.link}>{inviteLink(view.inviteCode)}</code>
              <CopyInviteButton key={view.inviteCode} code={view.inviteCode} />
            </div>
          ) : null}
          <Button
            variant="subtle"
            className={s.later}
            rightSection={<ArrowRight size={16} />}
            onClick={onLater}
          >
            Później
          </Button>
        </div>
      </section>
    </main>
  );
}

export function CampaignStartPage() {
  const navigate = useNavigate();
  return (
    <LiveCampaignGate>
      {(view) => (
        <CampaignStart
          view={view}
          onLater={() => navigate(`/campaigns/${view.id}`)}
        />
      )}
    </LiveCampaignGate>
  );
}
