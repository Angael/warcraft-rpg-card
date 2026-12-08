/**
 * Why: the page behind an invite link, `/join/:code`: pick which of your cloud characters joins.
 * Use in: App route. Keep out: the campaign itself (CampaignPage).
 */
import { CampaignApiError, campaignApi } from "@/campaign/campaignApi";
import { refreshCampaignList, useCampaignList } from "@/campaign/campaignStore";
import { CharacterCard } from "@/components/characters/CharacterCard";
import {
  type CharacterMeta,
  useCloudCharacterListStore,
} from "@/store/cloudCharacterRepository";
import type { AuthUser } from "@/store/useAuthStore";
import { Button, EmberwakeLoader, EmptyState, Text } from "@/ui";
import type { CampaignInvite } from "@wrpg/campaign";
import { Link2Off, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { CampaignGate } from "./CampaignGate";
import s from "./campaigns.module.css";

function JoinContent({ user, code }: { user: AuthUser; code: string }) {
  const navigate = useNavigate();
  const characters = useCloudCharacterListStore((state) => state.characters);
  const listReady = useCloudCharacterListStore(
    (state) => state.lastFetchedUserId === user.id,
  );
  const { list: campaigns } = useCampaignList();
  const [invite, setInvite] = useState<CampaignInvite | "invalid" | "failed">();
  const [joining, setJoining] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    campaignApi
      .invite(code)
      .then(setInvite)
      .catch((reason) =>
        setInvite(
          reason instanceof CampaignApiError && reason.status === 404
            ? "invalid"
            : "failed",
        ),
      );
  }, [code]);

  if (!invite || !listReady)
    return <EmberwakeLoader label="Wczytywanie zaproszenia…" />;
  if (invite === "invalid" || invite === "failed")
    return (
      <main className={s.page}>
        <EmptyState
          framed
          icon={<Link2Off size={30} />}
          title={
            invite === "invalid"
              ? "To zaproszenie nie działa"
              : "Nie udało się wczytać zaproszenia"
          }
        >
          {invite === "invalid"
            ? "Poproś mistrza gry o nowy link."
            : "Sprawdź połączenie i odśwież stronę."}
        </EmptyState>
      </main>
    );

  const campaignOf = (meta: CharacterMeta) =>
    campaigns?.find((campaign) => campaign.mySlugs.includes(meta.slug));

  const join = async (meta: CharacterMeta) => {
    setError(null);
    setJoining(meta.slug);
    try {
      const { id } = await campaignApi.join(code, meta.slug);
      await refreshCampaignList();
      navigate(`/campaigns/${id}`);
    } catch (reason) {
      setJoining(null);
      setError(
        reason instanceof CampaignApiError && reason.status === 409
          ? `${meta.name} jest już w innej kampanii. Najpierw ją opuść.`
          : "Nie udało się dołączyć. Spróbuj ponownie.",
      );
    }
  };

  return (
    <main className={s.page}>
      <header>
        <h1 className={s.title}>Dołącz do kampanii: {invite.name}</h1>
        <Text color="secondary">
          Prowadzi {invite.gmName}. Wybierz postać, którą będziesz grać. Wszyscy
          w kampanii zobaczą jej statystyki, zdolności i ekwipunek, ale nie
          twoje notatki ani historię postaci.
        </Text>
      </header>
      {error ? <Text color="danger">{error}</Text> : null}
      {characters.length ? (
        <div className={s.characters}>
          {characters.map((meta) => {
            const other = campaignOf(meta);
            return (
              <div key={meta.slug}>
                <CharacterCard
                  name={meta.name}
                  raceId={meta.raceId}
                  classId={meta.classId}
                  imageUrl={meta.characterImageUrl}
                  isLoading={joining === meta.slug}
                  disabled={
                    joining !== null ||
                    (other !== undefined && other.id !== invite.id)
                  }
                  onSelect={() => void join(meta)}
                />
                {other ? (
                  <Text size="sm" color="muted">
                    W kampanii: {other.name}
                  </Text>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          framed
          icon={<UserRound size={30} />}
          title="Nie masz postaci w chmurze"
          action={
            <Button component={Link} to="/create">
              Stwórz postać
            </Button>
          }
        >
          Stwórz ją lub zaimportuj, a potem otwórz ten link jeszcze raz.
        </EmptyState>
      )}
    </main>
  );
}

export function JoinCampaignPage() {
  const { code = "" } = useParams();
  return (
    <CampaignGate>
      {(user) => <JoinContent user={user} code={code} />}
    </CampaignGate>
  );
}
