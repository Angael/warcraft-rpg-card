/**
 * Why: "Twoje gry" on `/`, the one place to pick what to play, and the top of the page. Every character (the active
 * local one plus cloud saves, each with the campaign it plays in) and every campaign the user runs as game master
 * sit in the rail of GamesStage; the banner above shows the chosen one (picking a cloud character loads it and makes
 * it the open one; picking a campaign only shows it). The rail ends with "Nowa postać" (with import from a file) and
 * "Nowa kampania". Signed out it offers Google sign-in under the banner; right after signing in it briefly confirms
 * who is signed in (sign-out lives in AppMenu).
 * Use in: HomePage. The view is GamesStage; deletes ask in ConfirmDialog.
 * Keep out: the sheet chrome (top bar character menu lives in components/shell).
 */
import { analytics } from "@/analytics";
import { campaignApi } from "@/campaign/campaignApi";
import { refreshCampaignList, useCampaignList } from "@/campaign/campaignStore";
import { ConfirmDialog } from "@/campaign/components/ConfirmDialog";
import { NewCampaignDialog } from "@/campaign/components/NewCampaignDialog";
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { useResetCharacter } from "@/components/shell/useResetCharacter";
import { useCharacterOwnerStore } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import {
  type CharacterMeta,
  deleteCharacter,
  useCloudCharacterListStore,
} from "@/store/cloudCharacterRepository";
import { openCloudCharacter } from "@/store/openCloudCharacter";
import { flushCloudSaves } from "@/store/persistence/characterSync";
import { takeJustSignedIn, useAuthStore } from "@/store/useAuthStore";
import { Button, Group, Stack, Text } from "@/ui";
import { type CampaignSummary, campaignOfSlug } from "@wrpg/campaign";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { AccountBanner } from "./AccountBanner";
import { CloudListError } from "./CloudListError";
import classes from "./GamesRoster.module.css";
import { GamesStageView, type StageItem } from "./GamesStage";
import { useCharacterImport } from "./useCharacterImport";

/** How long the "signed in as" confirmation stays after coming back from Google. */
const WELCOME_MS = 6000;
const CURRENT_KEY = "character:current";

export function GamesRoster() {
  const navigate = useNavigate();
  const character = useCharacterStore((state) => state.character);
  const user = useAuthStore((state) => state.user);
  const isAuthLoading = useAuthStore((state) => state.isAuthLoading);
  const cloudEnabled = useAuthStore((state) => state.cloudEnabled);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);
  const signOut = useAuthStore((state) => state.signOut);
  const failedFor = useCloudCharacterListStore((state) => state.failedFor);
  const [deleting, setDeleting] = useState(false);
  const cloudChars = useCloudCharacterListStore((state) => state.characters);
  const lastFetchedUserId = useCloudCharacterListStore(
    (state) => state.lastFetchedUserId,
  );
  // Admin has another player's character open: it isn't one of "your" characters (OwnerBanner says whose).
  const isForeign = useCharacterOwnerStore((state) => state.owner !== null);

  const [error, setError] = useState<string | null>(null);
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);
  /** The character to delete: a cloud save, or the open one (`current`). */
  const [deleteConfirm, setDeleteConfirm] = useState<{
    name: string;
    slug: string | null;
    current: boolean;
  } | null>(null);
  const [campaignToDelete, setCampaignToDelete] =
    useState<CampaignSummary | null>(null);
  const [newCampaign, setNewCampaign] = useState(false);
  /** A campaign of yours shown in the banner instead of the open character. */
  const [campaignFocus, setCampaignFocus] = useState<string | null>(null);
  const characterImport = useCharacterImport();
  const campaigns = useCampaignList().list;
  const [welcome, setWelcome] = useState(takeJustSignedIn);
  useEffect(() => {
    if (!welcome) return;
    const timer = window.setTimeout(() => setWelcome(false), WELCOME_MS);
    return () => window.clearTimeout(timer);
  }, [welcome]);
  const [resetConfirm, setResetConfirm] = useState(false);
  const resetCharacter = useResetCharacter(() => navigate("/create"));

  const isLoggedIn = Boolean(user);
  const currentSlug = useCharacterOwnerStore((state) => state.slug);
  const currentInCloud =
    isForeign ||
    (isLoggedIn && cloudChars.some((meta) => meta.slug === currentSlug));
  const currentMeta = cloudChars.find((meta) => meta.slug === currentSlug);
  const showCurrent = character.isCreated && !isForeign;
  const others = showCurrent
    ? cloudChars.filter((meta) => meta.slug !== currentSlug)
    : cloudChars;
  const isBusy = deleting || loadingSlug !== null;

  const handleSelectCloud = async (meta: CharacterMeta) => {
    if (!user || isBusy) return;
    setError(null);
    setCampaignFocus(null);
    setLoadingSlug(meta.slug);
    const result = await openCloudCharacter({
      userId: user.id,
      slug: meta.slug,
    });
    setLoadingSlug(null);
    if (result.status === "opened") {
      analytics.track("character_loaded", { source: "cloud" });
      // Choosing makes it the active character: the banner above the rail shows it, the sheet opens from there.
    } else if (result.status === "missing") {
      setError("Nie znaleziono postaci w chmurze.");
    } else if (result.status === "invalid") {
      setError(result.error || "Nie udało się wczytać postaci z chmury.");
    } else {
      setError("Nie udało się wczytać postaci z chmury. Sprawdź połączenie.");
    }
  };

  const gmCampaigns =
    (user && campaigns?.filter(({ role }) => role === "gm")) || [];
  const currentCampaign = campaignOfSlug(campaigns, currentSlug);

  const handleNew = () => {
    if (!character.isCreated) {
      navigate("/create");
      return;
    }
    // Safe to drop the local copy without asking only when it lives in the cloud.
    if (currentInCloud) resetCharacter();
    else setResetConfirm(true);
  };

  const handleDelete = async ({
    slug,
    current,
  }: { slug: string | null; current: boolean }) => {
    setError(null);
    if (slug && user) {
      setDeleting(true);
      const deleted =
        (!current || (await flushCloudSaves())) &&
        (await deleteCharacter(slug));
      setDeleting(false);
      if (!deleted) {
        setError("Nie udało się usunąć postaci. Spróbuj ponownie.");
        return;
      }
      if (current && useCharacterOwnerStore.getState().slug !== slug) return;
    }
    // The open character goes from this browser too, so it is not saved again.
    if (current) useCharacterStore.getState().resetCharacter();
    analytics.track("character_deleted");
  };

  const handleDeleteCampaign = async (campaign: CampaignSummary) => {
    setError(null);
    try {
      await campaignApi.remove(campaign.id);
    } catch {
      setError(`Nie udało się usunąć kampanii ${campaign.name}.`);
    }
    await refreshCampaignList();
  };

  // One settled state instead of empty → cloud loader → list: hold a skeleton until auth resolves and,
  // when signed in, the first cloud listing for this user has landed.
  const isResolving =
    isAuthLoading || (Boolean(user) && lastFetchedUserId !== user?.id);

  const stageItems: StageItem[] | undefined = isResolving
    ? undefined
    : [
        ...(showCurrent
          ? [
              {
                kind: "character" as const,
                key: CURRENT_KEY,
                name: character.name,
                raceId: character.raceId,
                classId: character.classId,
                originId: character.originId || undefined,
                pathId: character.pathId || undefined,
                level: character.experience?.level,
                imageUrl: character.characterImageUrl,
                savedAt: currentMeta?.savedAt,
                campaign: currentCampaign,
                isCurrent: true,
                onSelect: () => setCampaignFocus(null),
                onDelete: () =>
                  setDeleteConfirm({
                    name: character.name,
                    slug: currentMeta ? currentMeta.slug : null,
                    current: true,
                  }),
              },
            ]
          : []),
        ...others.map((meta) => ({
          kind: "character" as const,
          key: `character:${meta.slug}`,
          name: meta.name,
          raceId: meta.raceId,
          classId: meta.classId,
          imageUrl: meta.characterImageUrl,
          savedAt: meta.savedAt,
          campaign: campaignOfSlug(campaigns, meta.slug),
          isLoading: loadingSlug === meta.slug,
          onSelect: () => void handleSelectCloud(meta),
          onDelete: () =>
            setDeleteConfirm({
              name: meta.name,
              slug: meta.slug,
              current: false,
            }),
        })),
        ...gmCampaigns.map((campaign) => ({
          kind: "campaign" as const,
          key: `campaign:${campaign.id}`,
          id: campaign.id,
          name: campaign.name,
          coverUrl: campaign.coverUrl,
          characterCount: campaign.characterCount,
          inCombat: campaign.inCombat,
          onSelect: () => setCampaignFocus(campaign.id),
          onDelete: () => setCampaignToDelete(campaign),
        })),
      ];
  const focusKey = loadingSlug
    ? `character:${loadingSlug}`
    : campaignFocus && gmCampaigns.some(({ id }) => id === campaignFocus)
      ? `campaign:${campaignFocus}`
      : showCurrent
        ? CURRENT_KEY
        : null;

  return (
    <div className={classes.roster}>
      {user && failedFor === user.id ? (
        <CloudListError userId={user.id} />
      ) : null}
      {user && failedFor === user.id && !stageItems ? null : (
        <GamesStageView
          items={stageItems}
          focusKey={focusKey}
          onCreate={handleNew}
          onImport={characterImport.pick}
          busy={isBusy}
          isAdmin={user?.isAdmin}
          newCampaign={
            cloudEnabled
              ? {
                  hint: user ? "Jako mistrz gry" : "Wymaga logowania",
                  onClick: () =>
                    user ? setNewCampaign(true) : void signInWithGoogle(),
                }
              : undefined
          }
        />
      )}

      {cloudEnabled && !isAuthLoading ? (
        user ? (
          welcome ? (
            <output className={`${classes.welcome} ${classes.reveal}`}>
              <AccountBanner
                status="signedIn"
                name={user.name}
                email={user.email}
                picture={user.picture}
                onSignOut={() => void signOut()}
              />
            </output>
          ) : null
        ) : (
          <div className={classes.reveal}>
            <AccountBanner status="signedOut" onSignIn={signInWithGoogle} />
          </div>
        )
      ) : null}

      {error || characterImport.error ? (
        <Text color="danger" size="sm">
          {error ?? characterImport.error}
        </Text>
      ) : null}

      {characterImport.element}

      {deleteConfirm ? (
        <ConfirmDialog
          title="Usuń postać"
          confirm="Usuń"
          onConfirm={() => void handleDelete(deleteConfirm)}
          onClose={() => setDeleteConfirm(null)}
        >
          Czy na pewno chcesz usunąć postać{" "}
          <Text as="span" weight="bold">
            {deleteConfirm.name || "bez imienia"}
          </Text>
          {deleteConfirm.slug ? " z chmury" : " z tej przeglądarki"}? Tej
          operacji nie można cofnąć.
        </ConfirmDialog>
      ) : null}

      {campaignToDelete ? (
        <ConfirmDialog
          title="Usuń kampanię"
          confirm="Usuń kampanię"
          onConfirm={() => void handleDeleteCampaign(campaignToDelete)}
          onClose={() => setCampaignToDelete(null)}
        >
          Kampania{" "}
          <Text as="span" weight="bold">
            {campaignToDelete.name}
          </Text>{" "}
          zniknie razem z notatkami i plikami. Postacie graczy zostaną, ale
          wyjdą z kampanii. Tej operacji nie można cofnąć.
        </ConfirmDialog>
      ) : null}

      <NewCampaignDialog
        opened={newCampaign}
        onClose={() => setNewCampaign(false)}
      />

      <ResponsiveDialog
        size="sm"
        opened={resetConfirm}
        onClose={() => setResetConfirm(false)}
        title="Zastąpić obecną postać?"
      >
        <Stack gap="md">
          <Text size="sm">
            {isLoggedIn
              ? "Postać "
              : "Bez logowania możesz mieć tylko jedną postać. Utworzenie nowej usunie postać "}
            <Text as="span" weight="bold">
              {character.name || "bez imienia"}
            </Text>
            {isLoggedIn
              ? " nie jest zapisana w chmurze. Nowa postać ją zastąpi i zostanie utracona."
              : " z tej przeglądarki."}
            {!isLoggedIn && cloudEnabled
              ? " Zaloguj się, aby zapisać ją w chmurze i mieć wiele postaci."
              : null}
          </Text>
          <Group justify="flex-end" gap="sm">
            <Button variant="subtle" onClick={() => setResetConfirm(false)}>
              Anuluj
            </Button>
            {!isLoggedIn && cloudEnabled ? (
              <Button
                variant="default"
                onClick={() => {
                  setResetConfirm(false);
                  void signInWithGoogle();
                }}
              >
                Zaloguj się
              </Button>
            ) : null}
            <Button
              tone="danger"
              onClick={() => {
                setResetConfirm(false);
                resetCharacter();
              }}
            >
              Usuń i stwórz nową
            </Button>
          </Group>
        </Stack>
      </ResponsiveDialog>
    </div>
  );
}
