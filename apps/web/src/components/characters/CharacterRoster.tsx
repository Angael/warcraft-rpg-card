/**
 * Why: the character list on `/`: every character the player has (the active local one plus cloud saves)
 * shown at once. Clicking a row makes it the active character and opens its sheet; the same panel creates,
 * imports and deletes characters and offers Google sign-in for cloud saves.
 * Use in: HomePage.
 * Keep out: the sheet chrome (top bar character menu lives in components/shell).
 */
import { analytics } from "@/analytics";
import { useResetCharacter } from "@/components/shell/ResetCharacterModal";
import { isFirebaseConfigured } from "@/lib/firebase";
import { useCharacterStore } from "@/store/characterStore";
import {
  type CharacterMeta,
  deleteCharacter,
  loadCharacter,
  nameToSlug,
  useFirestoreCharacterListStore,
} from "@/store/firestoreCharacterRepository";
import { setFirestoreLoadInProgress } from "@/store/persistence/characterSync";
import { useAuthStore } from "@/store/useAuthStore";
import { Button, Group, Stack, Text } from "@/ui";
import { Modal } from "@mantine/core";
import { Cloud, LogIn, Plus, Upload, UserRound } from "lucide-react";
import { type ChangeEvent, useRef, useState } from "react";
import { useNavigate } from "react-router";
import classes from "./CharacterRoster.module.css";
import { CharacterRow } from "./CharacterRow";
import { peekCharacterName, readTextFile } from "./characterFile";

export function CharacterRoster() {
  const navigate = useNavigate();
  const character = useCharacterStore((state) => state.character);
  const importJSON = useCharacterStore((state) => state.importJSON);
  const user = useAuthStore((state) => state.user);
  const isAuthLoading = useAuthStore((state) => state.isAuthLoading);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);
  const cloudChars = useFirestoreCharacterListStore(
    (state) => state.characters,
  );
  const lastFetchedUid = useFirestoreCharacterListStore(
    (state) => state.lastFetchedUid,
  );

  const [error, setError] = useState<string | null>(null);
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<CharacterMeta | null>(
    null,
  );
  const [deleting, setDeleting] = useState(false);
  const [pendingImport, setPendingImport] = useState<{
    json: string;
    name: string;
  } | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const { requestReset, modal: resetModal } = useResetCharacter(() =>
    navigate("/create"),
  );

  const isLoggedIn = isFirebaseConfigured && Boolean(user);
  const currentSlug = nameToSlug(character.name || "unnamed");
  const currentInCloud =
    isLoggedIn && cloudChars.some((meta) => meta.slug === currentSlug);
  const currentMeta = cloudChars.find((meta) => meta.slug === currentSlug);
  const others = character.isCreated
    ? cloudChars.filter((meta) => meta.slug !== currentSlug)
    : cloudChars;
  const isBusy = loadingSlug !== null;

  const openSheet = () => navigate("/info");

  const handleSelectCloud = async (meta: CharacterMeta) => {
    if (!user || isBusy) return;
    setError(null);
    setLoadingSlug(meta.slug);
    setFirestoreLoadInProgress(true);
    try {
      const raw = await loadCharacter(user.uid, meta.slug);
      if (!raw) {
        setError("Nie znaleziono postaci w chmurze.");
        return;
      }
      const result = importJSON(JSON.stringify(raw));
      if (!result.success) {
        setError(result.error || "Nie udało się wczytać postaci z chmury.");
        return;
      }
      analytics.track("character_loaded", { source: "cloud" });
      openSheet();
    } catch {
      setError("Nie udało się wczytać postaci z chmury. Sprawdź połączenie.");
    } finally {
      setFirestoreLoadInProgress(false);
      setLoadingSlug(null);
    }
  };

  const applyImport = (json: string) => {
    const result = importJSON(json);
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
    if (name && cloudChars.some((meta) => meta.slug === nameToSlug(name))) {
      setPendingImport({ json, name });
      return;
    }
    applyImport(json);
  };

  const handleNew = () => {
    if (!character.isCreated) {
      navigate("/create");
      return;
    }
    // Safe to drop the local copy without asking only when it lives in the cloud.
    requestReset(currentInCloud);
  };

  const handleDelete = async () => {
    if (!user || !deleteConfirm) return;
    setDeleting(true);
    await deleteCharacter(user.uid, deleteConfirm.slug);
    analytics.track("character_deleted");
    setDeleting(false);
    setDeleteConfirm(null);
  };

  const hasAny = character.isCreated || others.length > 0;
  // One settled state instead of empty → cloud loader → list: hold a skeleton until auth resolves and,
  // when signed in, the first cloud listing for this user has landed.
  const isResolving =
    isFirebaseConfigured &&
    (isAuthLoading || (Boolean(user) && lastFetchedUid !== user?.uid));

  return (
    <section className={classes.roster} aria-labelledby="roster-title">
      <header className={classes.head}>
        <h2 id="roster-title" className={classes.title}>
          Twoje postacie
        </h2>
        <Group gap={6} wrap="nowrap">
          <Button
            variant="default"
            size="compact-md"
            leftSection={<Upload size={14} />}
            onClick={() => importInputRef.current?.click()}
          >
            Import
          </Button>
          <Button
            size="compact-md"
            leftSection={<Plus size={14} />}
            onClick={handleNew}
          >
            Nowa postać
          </Button>
        </Group>
      </header>

      {isResolving ? (
        <div className={classes.grid} aria-busy="true">
          <div className={classes.skeleton} />
          <div className={classes.skeleton} />
        </div>
      ) : hasAny ? (
        <div className={`${classes.grid} ${classes.reveal}`}>
          {character.isCreated ? (
            <CharacterRow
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
            <CharacterRow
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
        </div>
      ) : (
        <div className={`${classes.empty} ${classes.reveal}`}>
          <UserRound size={28} className={classes.emptyIcon} />
          <Text weight="bold">Nie masz jeszcze żadnej postaci</Text>
          <Text size="sm" color="muted">
            Stwórz nową w kreatorze albo zaimportuj plik JSON.
          </Text>
          <Button
            style={{ marginTop: "var(--sp-xs)" }}
            leftSection={<Plus size={16} />}
            onClick={handleNew}
          >
            Stwórz postać
          </Button>
        </div>
      )}

      {isFirebaseConfigured && !user && !isAuthLoading ? (
        <button
          type="button"
          className={`${classes.signIn} ${classes.reveal}`}
          onClick={signInWithGoogle}
        >
          <Cloud size={16} />
          <span>
            Zaloguj się przez Google, aby zapisywać postacie w chmurze i
            przełączać się między nimi.
          </span>
          <LogIn size={14} className={classes.signInArrow} />
        </button>
      ) : null}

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

      <Modal
        opened={pendingImport !== null}
        onClose={() => setPendingImport(null)}
        title="Nadpisać postać w chmurze?"
        size="sm"
        centered
      >
        <Stack gap="md">
          <Text size="sm">
            W chmurze istnieje już postać o nazwie{" "}
            <Text as="span" weight="bold">
              {pendingImport?.name}
            </Text>
            . Import może ją nadpisać po automatycznym zapisie. Kontynuować?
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
                if (json) applyImport(json);
              }}
            >
              Importuj mimo to
            </Button>
          </Group>
        </Stack>
      </Modal>

      <Modal
        opened={deleteConfirm !== null}
        onClose={() => setDeleteConfirm(null)}
        title="Usuń postać z chmury"
        size="sm"
        centered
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
      </Modal>

      {resetModal}
    </section>
  );
}
