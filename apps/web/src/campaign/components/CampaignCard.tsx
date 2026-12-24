/**
 * Why: one campaign as a link: who runs it, how many characters, and whether they are fighting right now.
 * Use in: `/campaigns` and the home page.
 */
import { ActionCard, Badge } from "@/ui";
import type { CampaignSummary } from "@wrpg/campaign";
import { Crown, Swords, Users } from "lucide-react";
import { Link } from "react-router";

const charactersLabel = (count: number) =>
  count === 1 ? "1 postać" : `Postacie: ${count}`;

export function CampaignCard({ campaign }: { campaign: CampaignSummary }) {
  const isGm = campaign.role === "gm";
  return (
    <ActionCard
      component={Link}
      to={`/campaigns/${campaign.id}`}
      leading={isGm ? <Crown size={20} /> : <Users size={20} />}
      title={campaign.name}
      description={
        <>
          {isGm ? "Mistrz gry (Ty)" : `Gracz · prowadzi ${campaign.gmName}`} ·{" "}
          {charactersLabel(campaign.characterCount)}
        </>
      }
      trailing={
        campaign.inCombat ? (
          <Badge tone="danger" leftSection={<Swords size={12} />}>
            Walka
          </Badge>
        ) : undefined
      }
    />
  );
}
