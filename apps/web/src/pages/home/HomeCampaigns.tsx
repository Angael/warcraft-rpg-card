/**
 * Why: campaigns are not in the top bar, so the home page is where a table's game is entered: right under the hero,
 * one card per campaign. The open character's own campaign is in the hero above. For a GM without a character this is the first thing to open.
 * Use in: HomePage. Nothing for signed-out visitors and those without a campaign (AppMenu leads to `/campaigns`).
 */
import { useCampaignList } from "@/campaign/campaignStore";
import { CampaignCard } from "@/campaign/components/CampaignCard";
import { useOwnPlace } from "@/campaign/ownCampaign";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import classes from "../HomePage.module.css";
import { SectionHead } from "./SectionHead";

export function HomeCampaigns() {
  const { list } = useCampaignList();
  const { campaignId } = useOwnPlace();
  const others = list?.filter(({ id }) => id !== campaignId);
  if (!others?.length) return null;
  return (
    <section aria-labelledby="campaigns-title" className={classes.campaigns}>
      <SectionHead
        id="campaigns-title"
        title="Kampanie"
        action={
          <Link to="/campaigns" className={classes.more}>
            Nowa kampania <ArrowRight size={14} />
          </Link>
        }
      />
      <div className={classes.campaignCards}>
        {others.map((campaign) => (
          <CampaignCard key={campaign.id} campaign={campaign} />
        ))}
      </div>
    </section>
  );
}
