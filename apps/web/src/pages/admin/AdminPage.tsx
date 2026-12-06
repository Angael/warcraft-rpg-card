/**
 * Why: the admin page at `/admin`: every player's cloud characters grouped by owner. Opening one loads it as
 * the active character with its owner staged, so the sheet works as usual and autosave writes back into that
 * player's account (the shell shows OwnerBanner meanwhile).
 * "Eksportuj wszystkie" downloads all stored saves as one JSON file, for checking them outside the app.
 * Use in: App route `/admin` (only admins, `isAdmin` from /api/auth/me; the API enforces it too).
 * Keep out: save routing (persistence/characterSync) and HTTP details (cloudCharacterRepository).
 */
import { CharacterCard } from "@/components/characters/CharacterCard";
import { downloadJson } from "@/components/characters/characterFile";
import { useCharacterOwnerStore } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import {
  type AdminCharacterMeta,
  fetchAllCharactersAsAdmin,
  fetchCharactersExportAsAdmin,
  loadCharacter,
  nameToSlug,
} from "@/store/cloudCharacterRepository";
import {
  cloudMirrorFor,
  setCloudLoadInProgress,
} from "@/store/persistence/characterSync";
import { useAuthStore } from "@/store/useAuthStore";
import { Badge, Button, EmberwakeLoader, EmptyState, Text } from "@/ui";
import { Download, ShieldCheck, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import classes from "./AdminPage.module.css";

type Group = {
  owner: AdminCharacterMeta["owner"];
  chars: AdminCharacterMeta[];
};

export function AdminPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const isAuthLoading = useAuthStore((s) => s.isAuthLoading);
  const importJSON = useCharacterStore((s) => s.importJSON);
  const openOwner = useCharacterOwnerStore((s) => s.owner);
  const openName = useCharacterStore((s) => s.character.name);
  const [chars, setChars] = useState<AdminCharacterMeta[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.isAdmin) return;
    fetchAllCharactersAsAdmin()
      .then(setChars)
      .catch(() => setError("Nie udało się pobrać listy postaci."));
  }, [user?.isAdmin]);

  const groups = useMemo(() => {
    const byOwner = new Map<string, Group>();
    for (const c of chars ?? []) {
      const g = byOwner.get(c.owner.id) ?? { owner: c.owner, chars: [] };
      g.chars.push(c);
      byOwner.set(c.owner.id, g);
    }
    return [...byOwner.values()].sort((a, b) =>
      a.owner.email.localeCompare(b.owner.email),
    );
  }, [chars]);

  if (isAuthLoading) return <EmberwakeLoader label="Wczytywanie…" />;
  if (!user?.isAdmin) return <Navigate to="/" replace />;

  const open = async (meta: AdminCharacterMeta) => {
    const key = `${meta.owner.id}/${meta.slug}`;
    if (loadingKey) return;
    setError(null);
    setLoadingKey(key);
    setCloudLoadInProgress(true);
    try {
      const raw = await loadCharacter(meta.slug, meta.owner.id);
      if (!raw) {
        setError("Nie znaleziono postaci.");
        return;
      }
      // Own characters open normally; anyone else's keep saving into their account.
      const result = await importJSON(JSON.stringify(raw), {
        source: "cloud",
        owner: meta.owner.id === user.id ? null : meta.owner,
        mirror: cloudMirrorFor(meta.owner.id, meta.slug),
      });
      if (!result.success) {
        setError(result.error || "Nie udało się wczytać postaci.");
        return;
      }
      navigate("/info");
    } catch {
      setError("Nie udało się wczytać postaci. Sprawdź połączenie.");
    } finally {
      setCloudLoadInProgress(false);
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
        <Button
          className={classes.export}
          variant="light"
          leftSection={<Download size={16} />}
          loading={isExporting}
          disabled={!chars?.length}
          onClick={() => void exportAll()}
        >
          Eksportuj wszystkie (JSON)
        </Button>
      </header>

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
                const isOpen =
                  (openOwner?.id ?? user.id) === meta.owner.id &&
                  nameToSlug(openName || "unnamed") === meta.slug;
                return (
                  <CharacterCard
                    key={key}
                    name={meta.name}
                    raceId={meta.raceId}
                    classId={meta.classId}
                    imageUrl={meta.characterImageUrl}
                    savedAt={meta.savedAt}
                    isCurrent={isOpen}
                    isLoading={loadingKey === key}
                    disabled={loadingKey !== null}
                    onSelect={() => void open(meta)}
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
