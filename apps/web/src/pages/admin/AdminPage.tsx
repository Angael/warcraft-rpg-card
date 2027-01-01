/**
 * Why: the admin page at `/admin`: every player's cloud characters grouped by owner. Opening one loads it as
 * the active character with its owner staged, so the sheet works as usual and autosave writes back into that
 * player's account (the shell shows OwnerBanner meanwhile).
 * "Eksportuj wszystkie" downloads all stored saves as one JSON file, for checking them outside the app;
 * "Importuj" reads such a file back and lets the admin pick what to put on the server (AdminImportDialog).
 * Each card also downloads its own character, in the same format as the character menu's export.
 * Any character can be deleted from its card, after a confirmation.
 * Use in: App route `/admin` (only admins, `isAdmin` from /api/auth/me; the API enforces it too).
 * Keep out: save routing (persistence/characterSync) and HTTP details (cloudCharacterRepository).
 */
import { ConfirmDialog } from "@/campaign/components/ConfirmDialog";
import { CharacterCard } from "@/components/characters/CharacterCard";
import {
  downloadCharacterJson,
  downloadJson,
  readTextFile,
} from "@/components/characters/characterFile";
import {
  ownerLabel,
  useCharacterOwnerStore,
} from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import {
  type AdminCharacterMeta,
  deleteCharacterAsAdmin,
  fetchAllCharactersAsAdmin,
  fetchCharactersExportAsAdmin,
  fetchCharactersForUser,
  importCharactersAsAdmin,
  loadCharacter,
} from "@/store/cloudCharacterRepository";
import { openCloudCharacter } from "@/store/openCloudCharacter";
import { flushCloudSaves } from "@/store/persistence/characterSync";
import { useAuthStore } from "@/store/useAuthStore";
import { Badge, Button, EmberwakeLoader, EmptyState, Group, Text } from "@/ui";
import { Download, ShieldCheck, Upload, Users } from "lucide-react";
import { type ChangeEvent, useEffect, useMemo, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { AdminImportDialog } from "./AdminImportDialog";
import classes from "./AdminPage.module.css";
import { type ImportEntry, parseCharactersExport } from "./adminImport";

type OwnerGroup = {
  owner: AdminCharacterMeta["owner"];
  chars: AdminCharacterMeta[];
};

export function AdminPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const isAuthLoading = useAuthStore((s) => s.isAuthLoading);
  const openOwner = useCharacterOwnerStore((s) => s.owner);
  const openSlug = useCharacterOwnerStore((s) => s.slug);
  const [chars, setChars] = useState<AdminCharacterMeta[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const [pendingImport, setPendingImport] = useState<{
    fileName: string;
    entries: ImportEntry[];
  } | null>(null);
  const [toDelete, setToDelete] = useState<AdminCharacterMeta | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const reload = () =>
    fetchAllCharactersAsAdmin()
      .then(setChars)
      .catch(() => setError("Nie udało się pobrać listy postaci."));

  // biome-ignore lint/correctness/useExhaustiveDependencies: load once per admin session
  useEffect(() => {
    if (!user?.isAdmin) return;
    void reload();
  }, [user?.isAdmin]);

  const existingKeys = useMemo(
    () => new Set((chars ?? []).map((c) => `${c.owner.id}/${c.slug}`)),
    [chars],
  );

  const groups = useMemo(() => {
    const byOwner = new Map<string, OwnerGroup>();
    for (const c of chars ?? []) {
      const g = byOwner.get(c.owner.id) ?? { owner: c.owner, chars: [] };
      g.chars.push(c);
      byOwner.set(c.owner.id, g);
    }
    return [...byOwner.values()].sort((a, b) =>
      a.owner.email.localeCompare(b.owner.email),
    );
  }, [chars]);

  const isOpenCharacter = (meta: AdminCharacterMeta) =>
    (openOwner?.id ?? user?.id) === meta.owner.id && openSlug === meta.slug;

  if (isAuthLoading) return <EmberwakeLoader label="Wczytywanie…" />;
  if (!user?.isAdmin) return <Navigate to="/" replace />;

  const open = async (meta: AdminCharacterMeta) => {
    const key = `${meta.owner.id}/${meta.slug}`;
    if (loadingKey) return;
    setError(null);
    setLoadingKey(key);
    // Own characters open normally; anyone else's keep saving into their account.
    const result = await openCloudCharacter({
      userId: user.id,
      slug: meta.slug,
      owner: meta.owner.id === user.id ? null : meta.owner,
    });
    setLoadingKey(null);
    if (result.status === "opened") navigate("/info");
    else if (result.status === "missing") setError("Nie znaleziono postaci.");
    else if (result.status === "invalid")
      setError(result.error || "Nie udało się wczytać postaci.");
    else setError("Nie udało się wczytać postaci. Sprawdź połączenie.");
  };

  const remove = async (meta: AdminCharacterMeta) => {
    const isOpen = isOpenCharacter(meta);
    setError(null);
    setLoadingKey(`${meta.owner.id}/${meta.slug}`);
    try {
      // A queued autosave landing after the delete would bring the character back.
      if (isOpen) await flushCloudSaves();
      await deleteCharacterAsAdmin(meta.slug, meta.owner.id);
      if (isOpen) useCharacterStore.getState().resetCharacter();
      await Promise.all([
        reload(),
        meta.owner.id === user.id ? fetchCharactersForUser(user.id) : null,
      ]);
    } catch {
      setError("Nie udało się usunąć postaci. Sprawdź połączenie.");
    } finally {
      setLoadingKey(null);
    }
  };

  const exportOne = async (meta: AdminCharacterMeta) => {
    setError(null);
    setLoadingKey(`${meta.owner.id}/${meta.slug}`);
    try {
      // The server may not have the last edits of the open character yet.
      if (isOpenCharacter(meta)) await flushCloudSaves();
      const save = await loadCharacter(meta.slug, meta.owner.id);
      if (save) downloadCharacterJson(JSON.stringify(save, null, 2), meta.name);
      else setError("Nie znaleziono postaci.");
    } catch {
      setError("Nie udało się wyeksportować postaci. Sprawdź połączenie.");
    } finally {
      setLoadingKey(null);
    }
  };

  const exportAll = async () => {
    setError(null);
    setIsExporting(true);
    try {
      const json = await fetchCharactersExportAsAdmin();
      const date = new Date().toISOString().slice(0, 10);
      downloadJson(json, `warcraft-rpg-characters-${date}.json`);
    } catch {
      setError("Nie udało się wyeksportować postaci. Sprawdź połączenie.");
    } finally {
      setIsExporting(false);
    }
  };

  const pickImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0];
    e.currentTarget.value = "";
    if (!file) return;
    setError(null);
    const entries = parseCharactersExport(await readTextFile(file));
    if (!entries) setError("To nie jest plik eksportu postaci.");
    else if (entries.length === 0) setError("W pliku nie ma żadnych postaci.");
    else setPendingImport({ fileName: file.name, entries });
  };

  // Refresh both lists right away: this page's and the signed-in user's own (roster, top-bar switcher), which
  // is otherwise fetched only at sign-in, so saves imported into the admin's account show up without a reload.
  const runImport: typeof importCharactersAsAdmin = async (
    items,
    overwrite,
  ) => {
    const results = await importCharactersAsAdmin(items, overwrite);
    await Promise.all([reload(), fetchCharactersForUser(user.id)]);
    return results;
  };

  return (
    <main className={classes.page}>
      <header className={classes.head}>
        <h1 className={classes.title}>
          <ShieldCheck size={22} /> Panel admina
        </h1>
        <Text color="secondary" size="sm">
          Postacie wszystkich graczy. Otwarta postać zapisuje się na koncie
          swojego właściciela.
        </Text>
        <Group gap="sm" className={classes.actions}>
          <Button
            variant="light"
            leftSection={<Download size={16} />}
            loading={isExporting}
            disabled={!chars?.length}
            onClick={() => void exportAll()}
          >
            Eksportuj wszystkie (JSON)
          </Button>
          <Button
            variant="light"
            leftSection={<Upload size={16} />}
            disabled={chars === null}
            onClick={() => importInputRef.current?.click()}
          >
            Importuj z pliku
          </Button>
        </Group>
        <input
          ref={importInputRef}
          type="file"
          accept="application/json,.json"
          hidden
          data-testid="admin-import-file"
          onChange={(e) => void pickImportFile(e)}
        />
      </header>

      {pendingImport ? (
        <AdminImportDialog
          opened
          onClose={() => setPendingImport(null)}
          fileName={pendingImport.fileName}
          entries={pendingImport.entries}
          adminId={user.id}
          existingKeys={existingKeys}
          onImport={runImport}
        />
      ) : null}

      {toDelete ? (
        <ConfirmDialog
          title="Usuń postać"
          confirm="Usuń postać"
          onConfirm={() => void remove(toDelete)}
          onClose={() => setToDelete(null)}
        >
          Postać{" "}
          <Text as="span" weight="bold">
            {toDelete.name || "bez imienia"}
          </Text>{" "}
          {toDelete.owner.id === user.id ? (
            "zniknie z Twojego konta"
          ) : (
            <>
              zniknie z konta gracza{" "}
              <Text as="span" weight="bold">
                {ownerLabel(toDelete.owner)}
              </Text>
            </>
          )}{" "}
          i z kampanii, w której gra. Tej operacji nie można cofnąć.
        </ConfirmDialog>
      ) : null}

      {error ? (
        <Text color="danger" size="sm">
          {error}
        </Text>
      ) : null}

      {chars === null && !error ? (
        <EmberwakeLoader label="Wczytywanie postaci…" />
      ) : groups.length === 0 && !error ? (
        <EmptyState framed icon={<Users size={28} />} title="Brak postaci">
          Nikt jeszcze nie zapisał postaci w chmurze.
        </EmptyState>
      ) : (
        groups.map(({ owner, chars: list }) => (
          <section key={owner.id} className={classes.group}>
            <div className={classes.owner}>
              <Text weight="semibold">{owner.name || owner.email}</Text>
              {owner.name ? (
                <Text color="secondary" size="sm">
                  {owner.email}
                </Text>
              ) : null}
              {owner.id === user.id ? (
                <Badge size="xs" tone="accent">
                  Ty
                </Badge>
              ) : null}
              <Badge size="xs" tone="neutral" variant="outline">
                {list.length}
              </Badge>
            </div>
            <div className={classes.grid}>
              {list.map((meta) => {
                const key = `${meta.owner.id}/${meta.slug}`;
                return (
                  <CharacterCard
                    key={key}
                    name={meta.name}
                    raceId={meta.raceId}
                    classId={meta.classId}
                    imageUrl={meta.characterImageUrl}
                    savedAt={meta.savedAt}
                    isCurrent={isOpenCharacter(meta)}
                    isLoading={loadingKey === key}
                    disabled={loadingKey !== null}
                    onSelect={() => void open(meta)}
                    onExport={
                      loadingKey === null
                        ? () => void exportOne(meta)
                        : undefined
                    }
                    onDelete={
                      loadingKey === null ? () => setToDelete(meta) : undefined
                    }
                  />
                );
              })}
            </div>
          </section>
        ))
      )}
    </main>
  );
}
