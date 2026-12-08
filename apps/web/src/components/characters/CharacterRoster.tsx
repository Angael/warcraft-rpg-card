/**
 * Why: the character list on `/`: every character the player has (the active local one plus cloud saves)
 * shown at once. Clicking a row makes it the active character and opens its sheet; the same panel creates,
 * imports and deletes characters and offers Google sign-in for cloud saves.
 * Use in: HomePage. Cards are CharacterCard; confirms are ResponsiveDialog.
 * Keep out: the sheet chrome (top bar character menu lives in components/shell).
 */
import { analytics } from "@/analytics";
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { useResetCharacter } from "@/components/shell/useResetCharacter";
import { useCharacterOwnerStore } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import {
  type CharacterMeta,
  deleteCharacter,
  fetchCharactersForUser,
  nameToSlug,
  useCloudCharacterListStore,
} from "@/store/cloudCharacterRepository";
import { openCloudCharacter } from "@/store/openCloudCharacter";
import { useAuthStore } from "@/store/useAuthStore";
import {
  Button,
  Card,
  EmptyState,
  Group,
  PlainButton,
  Stack,
  Text,
} from "@/ui";
import { Plus, RotateCw, ShieldCheck, Upload, UserRound } from "lucide-react";
import { type ChangeEvent, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AccountBanner } from "./AccountBanner";
import { CharacterCard } from "./CharacterCard";
import classes from "./CharacterRoster.module.css";
import { peekCharacterName, readTextFile } from "./characterFile";

export function CharacterRoster() {
  const navigate = useNavigate();
  const character = useCharacterStore((state) => state.character);
  const importJSON = useCharacterStore((state) => state.importJSON);
  const user = useAuthStore((state) => state.user);
  const isAuthLoading = useAuthStore((state) => state.isAuthLoading);
  const cloudEnabled = useAuthStore((state) => state.cloudEnabled);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);
  const signOut = useAuthStore((state) => state.signOut);
  const signingOut = useAuthStore((state) => state.signOutState !== "idle");
  const cloudChars = useCloudCharacterListStore((state) => state.characters);
  const lastFetchedUserId = useCloudCharacterListStore(
    (state) => state.lastFetchedUserId,
  );
  const listStatus = useCloudCharacterListStore((state) => state.status);
  // The listing failed: the cloud may hold characters this page cannot show (#82).
  const listFailed = Boolean(user) && listStatus === "failed";
  // Admin has another player's character open: it isn't one of "your" characters (OwnerBanner says whose).
  const isForeign = useCharacterOwnerStore((state) => state.owner !== null);

  const [error, setError] = useState<string | null>(null);
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<CharacterMeta | null>(
    null,
  );
  const [deleting, setDeleting] = useState(false);
  const [pendingImport, setPendingImport] = useState<{
    json: string;
    name: string;
    /** The cloud listing failed, so it is unknown whether the name is taken. */
    unknown: boolean;
  } | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const [resetConfirm, setResetConfirm] = useState(false);
  const resetCharacter = useResetCharacter(() => navigate("/create"));

  const isLoggedIn = Boolean(user);
  const currentSlug = nameToSlug(character.name || "unnamed");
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
    } else if (result.status === "changed") {
      setError(
        "Obecna postać zmieniła się podczas wczytywania, więc jej nie zastąpiono. Wybierz postać ponownie.",
      );
    } else if (result.status === "unreachable") {
      setError("Nie udało się wczytać postaci z chmury. Sprawdź połączenie.");
    }
    // busy, cancelled: another load or a sign-out took over; nothing to say.
  };

  const applyImport = async (json: string) => {
    const result = await importJSON(json);
    if (!result.success) {
      setError(result.error || "Nieprawidłowy plik postaci");
      return;
    }
    analytics.track("character_loaded", { source: "file" });
    openSheet();
  };

  const handleImportChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    setError(null);
    let json: string;
    try {
      json = await readTextFile(file);
    } catch {
      setError("Nie udało się odczytać pliku postaci");
      return;
    }
    const name = peekCharacterName(json);
    if (name && listFailed) {
      setPendingImport({ json, name, unknown: true });
      return;
    }
    if (name && cloudChars.some((meta) => meta.slug === nameToSlug(name))) {
      setPendingImport({ json, name, unknown: false });
      return;
    }
    await applyImport(json);
  };

  const handleNew = () => {
    if (!character.isCreated) {
      navigate("/create");
      return;
    }
    // Safe to drop the local copy without asking only when it lives in the cloud.
    if (currentInCloud) resetCharacter();
    else setResetConfirm(true);
  };

  // The dialog stays open (and cannot be dismissed) until the delete answers, so it always closes its own confirm.
  const handleDelete = async () => {
    if (!user || !deleteConfirm || deleting) return;
    setError(null);
    setDeleting(true);
    const deleted = await deleteCharacter(deleteConfirm.slug);
    setDeleting(false);
    setDeleteConfirm(null);
    if (deleted) analytics.track("character_deleted");
    else setError("Nie udało się usunąć postaci. Sprawdź połączenie.");
  };
  const closeDeleteConfirm = () => {
    if (!deleting) setDeleteConfirm(null);
  };

  const hasAny = showCurrent || others.length > 0;
  // One settled state instead of empty → cloud loader → list: hold a skeleton until auth resolves and,
  // when signed in, the first cloud listing for this user has landed.
  const isResolving =
    isAuthLoading ||
    (Boolean(user) &&
      (lastFetchedUserId !== user?.id ||
        listStatus === "idle" ||
        listStatus === "loading"));

  return (
    <section className={classes.roster} aria-labelledby="roster-title">
      {cloudEnabled && !isAuthLoading ? (
        <div className={classes.reveal}>
          {user ? (
            <AccountBanner
              status="signedIn"
              name={user.name}
              email={user.email}
              picture={user.picture}
              onSignOut={() => void signOut()}
              signingOut={signingOut}
            />
          ) : (
            <AccountBanner status="signedOut" onSignIn={signInWithGoogle} />
          )}
        </div>
      ) : null}

      <header className={classes.head}>
        <h2 id="roster-title" className={classes.title}>
          Twoje postacie
        </h2>
        <Group gap="xs">
          {user?.isAdmin ? (
            <Link to="/admin" className={classes.adminLink}>
              <ShieldCheck size={14} /> Panel admina
            </Link>
          ) : null}
          <Button
            variant="default"
            size="compact-md"
            leftSection={<Upload size={14} />}
            onClick={() => importInputRef.current?.click()}
          >
            Import
          </Button>
        </Group>
      </header>

      {listFailed && !isResolving ? (
        <Card surface="inset" padding="sm" className={classes.listError}>
          <Group gap="sm" justify="space-between">
            <Text color="danger" size="sm">
              Nie udało się wczytać listy postaci z chmury. Mogą tam być
              postacie, których tu nie widać.
            </Text>
            <Button
              variant="default"
              size="compact-md"
              leftSection={<RotateCw size={14} />}
              onClick={() => user && void fetchCharactersForUser(user.id)}
            >
              Spróbuj ponownie
            </Button>
          </Group>
        </Card>
      ) : null}

      {isResolving ? (
        <div className={classes.grid} aria-busy="true">
          <div className={classes.skeleton} />
          <div className={classes.skeleton} />
        </div>
      ) : hasAny || listFailed ? (
        <div className={`${classes.grid} ${classes.reveal}`}>
          {showCurrent ? (
            <CharacterCard
              name={character.name}
              raceId={character.raceId}
              classId={character.classId}
              imageUrl={character.characterImageUrl}
              savedAt={currentMeta?.savedAt}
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
          Stwórz bohatera w kreatorze albo zaimportuj plik JSON.
        </EmptyState>
      )}

      {error ? (
        <Text color="danger" size="sm">
          {error}
        </Text>
      ) : null}

      <input
        ref={importInputRef}
        type="file"
        accept="application/json,.json"
        hidden
        onChange={(e) => void handleImportChange(e)}
      />

      <ResponsiveDialog
        size="sm"
        opened={pendingImport !== null}
        onClose={() => setPendingImport(null)}
        title="Nadpisać postać w chmurze?"
      >
        <Stack gap="md">
          <Text size="sm">
            {pendingImport?.unknown
              ? "Nie udało się sprawdzić, czy w chmurze jest już postać o nazwie "
              : "W chmurze istnieje już postać o nazwie "}
            <Text as="span" weight="bold">
              {pendingImport?.name}
            </Text>
            {pendingImport?.unknown
              ? ". Jeśli jest, import może ją nadpisać po automatycznym zapisie. Kontynuować?"
              : ". Import może ją nadpisać po automatycznym zapisie. Kontynuować?"}
          </Text>
          <Group justify="flex-end" gap="sm">
            <Button variant="subtle" onClick={() => setPendingImport(null)}>
              Anuluj
            </Button>
            <Button
              tone="danger"
              onClick={() => {
                const json = pendingImport?.json;
                setPendingImport(null);
                if (json) void applyImport(json);
              }}
            >
              Importuj mimo to
            </Button>
          </Group>
        </Stack>
      </ResponsiveDialog>

      <ResponsiveDialog
        size="sm"
        opened={deleteConfirm !== null}
        onClose={closeDeleteConfirm}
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
            <Button
              variant="subtle"
              disabled={deleting}
              onClick={closeDeleteConfirm}
            >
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
