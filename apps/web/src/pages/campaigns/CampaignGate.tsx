/**
 * Why: campaigns live on the server, so every campaign page first waits for sign-in to resolve and asks a
 * signed-out visitor to sign in. They come back to the same address, invite links included.
 * `LiveCampaignGate` also opens the campaign from the address (`:id`), with its loading and missing states.
 * Use in: the campaign pages, around their content.
 */
import { type LiveCampaign, useCampaign } from "@/campaign/campaignStore";
import { GoogleIcon } from "@/components/shared/GoogleIcon";
import { type AuthUser, useAuthStore } from "@/store/useAuthStore";
import { Button, EmberwakeLoader, EmptyState, Text } from "@/ui";
import type { CampaignView } from "@wrpg/campaign";
import { Users } from "lucide-react";
import type { ReactNode } from "react";
import { Link, useParams } from "react-router";
import s from "./campaigns.module.css";

export function CampaignGate({
  children,
}: { children: (user: AuthUser) => ReactNode }) {
  const { user, isAuthLoading, cloudEnabled, signInWithGoogle } =
    useAuthStore();
  if (isAuthLoading) return <EmberwakeLoader label="Wczytywanie…" />;
  if (user) return children(user);
  return (
    <main className={s.page}>
      <EmptyState
        framed
        icon={<Users size={30} />}
        title="Kampanie wymagają konta"
        action={
          cloudEnabled ? (
            <Button
              variant="default"
              leftSection={<GoogleIcon size={16} />}
              onClick={() => void signInWithGoogle()}
            >
              Zaloguj przez Google
            </Button>
          ) : null
        }
      >
        {cloudEnabled
          ? "Mistrz gry i gracze logują się tak samo. Mistrzem gry kampanii jest ten, kto ją założy."
          : "Serwer jest teraz nieosiągalny. Spróbuj ponownie za chwilę."}
      </EmptyState>
    </main>
  );
}

type CampaignContent = (
  view: CampaignView,
  campaign: LiveCampaign,
) => ReactNode;

function OpenCampaign({
  id,
  children,
}: { id: string; children: CampaignContent }) {
  const campaign = useCampaign(id);
  if (campaign?.view) return children(campaign.view, campaign);
  if (campaign?.status === "missing")
    return (
      <main className={s.page}>
        <EmptyState
          framed
          icon={<Users size={30} />}
          title="Nie ma takiej kampanii"
          action={
            <Button variant="light" component={Link} to="/campaigns">
              Twoje kampanie
            </Button>
          }
        >
          Została usunięta albo twojej postaci już w niej nie ma.
        </EmptyState>
      </main>
    );
  return (
    <EmberwakeLoader
      label={
        campaign?.offline
          ? "Brak połączenia, próbuję ponownie…"
          : "Wczytywanie kampanii…"
      }
    />
  );
}

export function LiveCampaignGate({ children }: { children: CampaignContent }) {
  const { id = "" } = useParams();
  return (
    <CampaignGate>
      {() => (
        <OpenCampaign key={id} id={id}>
          {children}
        </OpenCampaign>
      )}
    </CampaignGate>
  );
}

/** What went wrong: no connection, or the last change was not saved. */
export function CampaignProblems({
  offline,
  failed,
}: { offline: boolean; failed: boolean }) {
  return (
    <>
      {offline ? (
        <Text color="danger" size="sm">
          Brak połączenia. Widzisz ostatni znany stan.
        </Text>
      ) : null}
      {failed ? (
        <Text color="danger" size="sm" role="alert">
          Nie udało się zapisać zmiany. Spróbuj ponownie.
        </Text>
      ) : null}
    </>
  );
}
