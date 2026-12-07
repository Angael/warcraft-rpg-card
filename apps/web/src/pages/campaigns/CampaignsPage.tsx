/**
 * Why: the page at `/campaigns`: the campaigns you run or play in, and creating one (which makes you its GM).
 * Use in: App route. Keep out: the campaign itself (CampaignPage) and joining (JoinCampaignPage).
 */
import { campaignApi } from "@/campaign/campaignApi";
import { refreshCampaignList, useCampaignList } from "@/campaign/campaignStore";
import {
  ActionCard,
  Badge,
  Button,
  EmberwakeLoader,
  EmptyState,
  Group,
  SimpleGrid,
  Text,
  TextInput,
  UiTile,
} from "@/ui";
import { type CampaignSummary, MAX_NAME } from "@wrpg/campaign";
import { Crown, Plus, Swords, Users } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { CampaignGate } from "./CampaignGate";
import s from "./campaigns.module.css";

const charactersLabel = (count: number) =>
  count === 1 ? "1 postać" : `Postacie: ${count}`;

function CampaignCard({ campaign }: { campaign: CampaignSummary }) {
  const isGm = campaign.role === "gm";
  return (
    <ActionCard
      component={Link}
      to={`/campaigns/${campaign.id}`}
      leading={isGm ? <Crown size={20} /> : <Users size={20} />}
      title={campaign.name}
      description={
        <>
          {isGm ? "Prowadzisz" : `Prowadzi ${campaign.gmName}`} ·{" "}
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

function CampaignsContent() {
  const navigate = useNavigate();
  const { list, failed } = useCampaignList();
  const [name, setName] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    void refreshCampaignList();
  }, []);

  const create = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || creating) return;
    setCreating(true);
    setError(false);
    try {
      const { id } = await campaignApi.create(name);
      void refreshCampaignList();
      navigate(`/campaigns/${id}`);
    } catch {
      setError(true);
      setCreating(false);
    }
  };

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
      ) : list.length ? (
        <SimpleGrid minColWidth={300} spacing="md">
          {list.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </SimpleGrid>
      ) : (
        <EmptyState
          framed
          icon={<Users size={30} />}
          title="Nie masz jeszcze kampanii"
        >
          Załóż własną poniżej albo poproś mistrza gry o link z zaproszeniem.
        </EmptyState>
      )}

      <UiTile
        title="Nowa kampania"
        titleIcon={<Crown size={18} />}
        description="Zostaniesz jej mistrzem gry: zaprosisz graczy, poprowadzisz walkę i nadasz statusy."
        collapsible={false}
      >
        <form onSubmit={create}>
          <Group gap="sm" align="flex-end">
            <TextInput
              className={s.grow}
              label="Nazwa"
              maxLength={MAX_NAME}
              value={name}
              onChange={(event) => setName(event.currentTarget.value)}
            />
            <Button
              type="submit"
              leftSection={<Plus size={16} />}
              loading={creating}
              disabled={!name.trim()}
            >
              Załóż kampanię
            </Button>
          </Group>
          {error ? (
            <Text color="danger" size="sm">
              Nie udało się założyć kampanii. Spróbuj ponownie.
            </Text>
          ) : null}
        </form>
      </UiTile>
    </main>
  );
}

export function CampaignsPage() {
  return <CampaignGate>{() => <CampaignsContent />}</CampaignGate>;
}
