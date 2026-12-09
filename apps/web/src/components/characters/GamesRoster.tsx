/**
 * Why: "Twoje gry" on `/`: the one place to pick what to play. Every character (the active local one plus cloud
 * saves, each with the campaign it plays in) and every campaign the user runs as game master, side by side;
 * plus creating a character, importing one and creating a campaign. Signed out it offers Google sign-in;
 * right after signing in it briefly confirms who is signed in (sign-out lives in AppMenu).
 * Use in: HomePage. Cards are CharacterCard / GmCampaignTile; confirms are ResponsiveDialog.
 * Keep out: the sheet chrome (top bar character menu lives in components/shell).
 */
import { analytics } from "@/analytics";
import { useCampaignList } from "@/campaign/campaignStore";
import { GmCampaignTile } from "@/campaign/components/GmCampaignTile";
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
import { Button, EmptyState, Group, PlainButton, Stack, Text } from "@/ui";
import { Crown, Plus, ShieldCheck, Upload, UserRound } from "lucide-react";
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
  const [deleteConfirm, setDeleteConfirm] = useState<CharacterMeta | null>(
    null,
  );
  const [deleting, setDeleting] = useState(false);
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

  const handleDelete = async () => {
    if (!user || !deleteConfirm) return;
    setDeleting(true);
    await deleteCharacter(deleteConfirm.slug);
    analytics.track("character_deleted");
    setDeleting(false);
    setDeleteConfirm(null);
  };

  const hasAny = showCurrent || others.length > 0 || gmCampaigns.length > 0;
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
          {user ? (
            <Button
              variant="subtle"
              size="compact-md"
              leftSection={<Crown size={14} />}
              onClick={() => navigate("/campaigns")}
            >
              Nowa kampania
            </Button>
          ) : null}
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
      ) : hasAny ? (
        <div className={`${classes.grid} ${classes.reveal}`}>
          {gmCampaigns.map((campaign) => (
            <GmCampaignTile
              key={campaign.id}
              campaign={campaign}
              onOpen={() => navigate(`/campaigns/${campaign.id}`)}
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
              onDelete={() => setDeleteConfirm(meta)}
            />
          ))}
          <PlainButton
            className={classes.newCard}
            onClick={handleNew}
            disabled={isBusy}
          >
            <span className={classes.newIcon} aria-hidden="true">
              <Plus size={22} />
            </span>
            <span className={classes.newLabel}>Nowa postać</span>
            <span className={classes.newHint}>Otwórz kreator postaci</span>
          </PlainButton>
        </div>
      ) : (
        <EmptyState
          framed
          className={classes.reveal}
          icon={<UserRound size={28} />}
          title="Twoja drużyna jest pusta"
          action={
            <Button leftSection={<Plus size={16} />} onClick={handleNew}>
              Stwórz postać
            </Button>
          }
        >
          Stwórz bohatera w kreatorze albo zaimportuj plik postaci.
        </EmptyState>
      )}

      {error || characterImport.error ? (
        <Text color="danger" size="sm">
          {error ?? characterImport.error}
        </Text>
      ) : null}

      {characterImport.element}

      <ResponsiveDialog
        size="sm"
        opened={deleteConfirm !== null}
        onClose={() => setDeleteConfirm(null)}
        title="Usuń postać z chmury"
      >
        <Stack gap="md">
          <Text size="sm">
            Czy na pewno chcesz usunąć postać{" "}
            <Text as="span" weight="bold">
              {deleteConfirm?.name}
            </Text>{" "}
            z chmury? Tej operacji nie można cofnąć.
          </Text>
          <Group justify="flex-end" gap="sm">
            <Button variant="subtle" onClick={() => setDeleteConfirm(null)}>
              Anuluj
            </Button>
            <Button
              tone="danger"
              loading={deleting}
              onClick={() => void handleDelete()}
            >
              Usuń
            </Button>
          </Group>
        </Stack>
      </ResponsiveDialog>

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
