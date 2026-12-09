/**
 * Why: "Twoje gry" on `/`: the one place to pick what to play. Every character (the active local one plus cloud
 * saves, each with the campaign it plays in) and every campaign the user runs as game master, side by side;
 * the grid ends with two dashed cards, one per role: "Nowa postać" (as a player) and "Nowa kampania" (as a GM, in a
 * dialog). Characters and campaigns are deleted from their cards. Signed out it offers Google sign-in;
 * right after signing in it briefly confirms who is signed in (sign-out lives in AppMenu).
 * Use in: HomePage. Cards are CharacterCard / GmCampaignTile; deletes ask in ConfirmDialog.
 * Keep out: the sheet chrome (top bar character menu lives in components/shell).
 */
import { analytics } from "@/analytics";
import { campaignApi } from "@/campaign/campaignApi";
import { refreshCampaignList, useCampaignList } from "@/campaign/campaignStore";
import { ConfirmDialog } from "@/campaign/components/ConfirmDialog";
import { GmCampaignTile } from "@/campaign/components/GmCampaignTile";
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
import { takeJustSignedIn, useAuthStore } from "@/store/useAuthStore";
import { AddCard, Button, Group, Stack, Text } from "@/ui";
import type { CampaignSummary } from "@wrpg/campaign";
import { Crown, Plus, ShieldCheck, Upload } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AccountBanner } from "./AccountBanner";
import { CharacterCard } from "./CharacterCard";
import classes from "./GamesRoster.module.css";
import { useCharacterImport } from "./useCharacterImport";

/** How long the "signed in as" confirmation stays after coming back from Google. */
const WELCOME_MS = 6000;

export function GamesRoster() {
  const navigate = useNavigate();
  const character = useCharacterStore((state) => state.character);
  const user = useAuthStore((state) => state.user);
  const isAuthLoading = useAuthStore((state) => state.isAuthLoading);
  const cloudEnabled = useAuthStore((state) => state.cloudEnabled);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);
  const signOut = useAuthStore((state) => state.signOut);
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
  const isBusy = loadingSlug !== null;

  const openSheet = () => navigate("/info");

  const handleSelectCloud = async (meta: CharacterMeta) => {
    if (!user || isBusy) return;
    setError(null);
    setLoadingSlug(meta.slug);
    const result = await openCloudCharacter({
      userId: user.id,
      slug: meta.slug,
    });
    setLoadingSlug(null);
    if (result.status === "opened") {
      analytics.track("character_loaded", { source: "cloud" });
      // Choosing makes it the active character (hero banner); the sheet opens from there.
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (result.status === "missing") {
      setError("Nie znaleziono postaci w chmurze.");
    } else if (result.status === "invalid") {
      setError(result.error || "Nie udało się wczytać postaci z chmury.");
    } else {
      setError("Nie udało się wczytać postaci z chmury. Sprawdź połączenie.");
    }
  };

  /** The campaign a character of yours plays in (as a player). */
  const campaignOf = (slug: string) =>
    campaigns?.find(
      (campaign) =>
        campaign.role === "player" && campaign.mySlugs.includes(slug),
    );
  const gmCampaigns =
    (user && campaigns?.filter(({ role }) => role === "gm")) || [];
  const currentCampaign = currentSlug ? campaignOf(currentSlug) : undefined;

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
    if (slug && user) await deleteCharacter(slug);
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

  return (
    <section className={classes.roster} aria-labelledby="roster-title">
      <header className={classes.head}>
        <h2 id="roster-title" className={classes.title}>
          Twoje gry
        </h2>
        <Group gap="xs" wrap="nowrap">
          {user?.isAdmin ? (
            <Link to="/admin" className={classes.adminLink}>
              <ShieldCheck size={14} /> Panel admina
            </Link>
          ) : null}
          <Button
            variant="subtle"
            size="compact-md"
            leftSection={<Upload size={14} />}
            onClick={characterImport.pick}
          >
            Importuj postać
          </Button>
        </Group>
      </header>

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

      {isResolving ? (
        <div className={classes.grid} aria-busy="true">
          <div className={classes.skeleton} />
          <div className={classes.skeleton} />
        </div>
      ) : (
        <div className={`${classes.grid} ${classes.reveal}`}>
          {gmCampaigns.map((campaign) => (
            <GmCampaignTile
              key={campaign.id}
              campaign={campaign}
              onOpen={() => navigate(`/campaigns/${campaign.id}`)}
              onDelete={() => setCampaignToDelete(campaign)}
            />
          ))}
          {showCurrent ? (
            <CharacterCard
              name={character.name}
              raceId={character.raceId}
              classId={character.classId}
              imageUrl={character.characterImageUrl}
              savedAt={currentMeta?.savedAt}
              campaign={currentCampaign?.name}
              campaignInCombat={currentCampaign?.inCombat}
              isCurrent
              disabled={isBusy}
              onSelect={openSheet}
              onDelete={() =>
                setDeleteConfirm({
                  name: character.name,
                  slug: currentMeta ? currentMeta.slug : null,
                  current: true,
                })
              }
            />
          ) : null}
          {others.map((meta) => (
            <CharacterCard
              key={meta.slug}
              name={meta.name}
              raceId={meta.raceId}
              classId={meta.classId}
              imageUrl={meta.characterImageUrl}
              savedAt={meta.savedAt}
              campaign={campaignOf(meta.slug)?.name}
              campaignInCombat={campaignOf(meta.slug)?.inCombat}
              isLoading={loadingSlug === meta.slug}
              disabled={isBusy}
              onSelect={() => void handleSelectCloud(meta)}
              onDelete={() =>
                setDeleteConfirm({
                  name: meta.name,
                  slug: meta.slug,
                  current: false,
                })
              }
            />
          ))}
          <div className={classes.addRow}>
            <AddCard
              compact
              audience="Jako gracz"
              label="Nowa postać"
              hint="Otwórz kreator postaci"
              icon={<Plus size={22} />}
              onClick={handleNew}
              disabled={isBusy}
            />
            {cloudEnabled ? (
              <AddCard
                compact
                audience="Jako mistrz gry"
                label="Nowa kampania"
                hint={
                  user
                    ? "Zaproś graczy i poprowadź walkę"
                    : "Wymaga logowania przez Google"
                }
                icon={<Crown size={22} />}
                onClick={() =>
                  user ? setNewCampaign(true) : void signInWithGoogle()
                }
                disabled={isBusy}
              />
            ) : null}
          </div>
        </div>
      )}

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
    </section>
  );
}
