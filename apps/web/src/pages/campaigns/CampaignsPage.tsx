/**
 * Why: the page at `/campaigns`: the campaigns you run or play in, ending with a dashed "Nowa kampania" card that
 * opens NewCampaignDialog (creating one makes you its GM).
 * Use in: App route. Keep out: the campaign itself (CampaignPage) and joining (JoinCampaignPage).
 */
import { refreshCampaignList, useCampaignList } from "@/campaign/campaignStore";
import { CampaignCard } from "@/campaign/components/CampaignCard";
import { NewCampaignDialog } from "@/campaign/components/NewCampaignDialog";
import { AddCard, Button, EmberwakeLoader, EmptyState, SimpleGrid } from "@/ui";
import { Crown } from "lucide-react";
import { useEffect, useState } from "react";
import { CampaignGate } from "./CampaignGate";
import s from "./campaigns.module.css";

function CampaignsContent() {
  const { list, failed } = useCampaignList();
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    void refreshCampaignList();
  }, []);

  return (
    <main className={s.page}>
      <h1 className={s.title}>Kampanie</h1>

      {list === null ? (
        failed ? (
          <EmptyState
            framed
            title="Nie udało się pobrać kampanii"
            action={
              <Button
                variant="light"
                onClick={() => void refreshCampaignList()}
              >
                Spróbuj ponownie
              </Button>
            }
          >
            Sprawdź połączenie z internetem.
          </EmptyState>
        ) : (
          <EmberwakeLoader label="Wczytywanie kampanii…" />
        )
      ) : (
        <SimpleGrid minColWidth={300} spacing="md">
          {list.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
          <AddCard
            audience="Jako mistrz gry"
            label="Nowa kampania"
            hint={
              list.length
                ? "Zaproś graczy i poprowadź walkę"
                : "Albo poproś mistrza gry o link z zaproszeniem"
            }
            icon={<Crown size={20} />}
            compact
            onClick={() => setCreating(true)}
          />
        </SimpleGrid>
      )}

      <NewCampaignDialog opened={creating} onClose={() => setCreating(false)} />
    </main>
  );
}

export function CampaignsPage() {
  return <CampaignGate>{() => <CampaignsContent />}</CampaignGate>;
}
