import { PanelCard } from "@/components/ui/PanelCard";
import { CLASS_NAME } from "@/data/classes";
import { RACE_NAME } from "@/data/races";
import { isFirebaseConfigured } from "@/lib/firebase";
import {
  setFirestoreLoadInProgress,
  useCharacterStore,
} from "@/store/characterStore";
import {
  type CharacterMeta,
  deleteCharacter,
  listCharacters,
  loadCharacter,
} from "@/store/firestoreCharacterRepository";
import { useUiStore } from "@/store/uiStore";
import { useAuthStore } from "@/store/useAuthStore";
import {
  ActionIcon,
  Avatar,
  Badge,
  Button,
  Collapse,
  Divider,
  Group,
  Loader,
  Modal,
  Stack,
  Text,
  Tooltip,
  UnstyledButton,
} from "@mantine/core";
import {
  Check,
  ChevronDown,
  Download,
  LogIn,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import {
  type ChangeEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import classes from "./CharacterSelectTile.module.css";

interface CharacterSelectTileProps {
  onOpenReset: () => void;
  onImportError: (message: string | null) => void;
  onExpandedChange?: (expanded: boolean) => void;
}

const formatDate = (iso: string) => {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString("pl-PL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
};

interface CharacterRowProps {
  name: string;
  raceId?: string;
  classId?: string;
  imageUrl?: string;
  savedAt?: string;
  isCurrent?: boolean;
  isLoading?: boolean;
  onSelect?: () => void;
  onDelete?: () => void;
  /** When true, renders as static (no hover, no click) — used for the collapsed header */
  static?: boolean;
}

function CharacterRow({
  name,
  raceId,
  classId,
  imageUrl,
  savedAt,
  isCurrent,
  isLoading,
  onSelect,
  onDelete,
  static: isStatic,
}: CharacterRowProps) {
  const raceName = RACE_NAME[raceId as keyof typeof RACE_NAME] ?? raceId ?? "";
  const className =
    CLASS_NAME[classId as keyof typeof CLASS_NAME] ?? classId ?? "";

  const inner = (
    <Group gap="sm" wrap="nowrap" align="center">
      <Avatar src={imageUrl || undefined} radius="md" size={48} color="orange">
        {(name.trim().charAt(0) || "?").toUpperCase()}
      </Avatar>
      <Stack gap={1} style={{ flex: 1, minWidth: 0 }}>
        <Group gap={6} wrap="nowrap" align="center">
          <Text fw={700} size="sm" truncate>
            {name || "Nowy Bohater"}
          </Text>
          {isCurrent && (
            <Badge
              size="xs"
              variant="light"
              color="orange"
              style={{ flexShrink: 0 }}
            >
              aktywna
            </Badge>
          )}
        </Group>
        {(raceName || className) && (
          <Text size="xs" c="dimmed" truncate>
            {[raceName, className].filter(Boolean).join(" · ")}
          </Text>
        )}
        {savedAt && (
          <Text size="xs" c="dimmed" style={{ opacity: 0.6 }}>
            {formatDate(savedAt)}
          </Text>
        )}
      </Stack>
      {!isStatic &&
        (isLoading ? (
          <Loader size="xs" color="orange" />
        ) : (
          onDelete && (
            <Tooltip label="Usuń z chmury" withArrow>
              <ActionIcon
                size="sm"
                variant="subtle"
                color="red"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete();
                }}
                aria-label={`Usuń ${name}`}
              >
                <Trash2 size={14} />
              </ActionIcon>
            </Tooltip>
          )
        ))}
    </Group>
  );

  if (isStatic) {
    return <div className={classes.characterRowStatic}>{inner}</div>;
  }

  return (
    <UnstyledButton
      className={[
        classes.characterRow,
        isCurrent ? classes.characterRowActive : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={onSelect}
      disabled={isLoading}
    >
      {inner}
    </UnstyledButton>
  );
}

export function CharacterSelectTile({
  onOpenReset,
  onImportError,
  onExpandedChange,
}: CharacterSelectTileProps) {
  const character = useCharacterStore((state) => state.character);
  const importJSON = useCharacterStore((state) => state.importJSON);
  const exportJSON = useCharacterStore((state) => state.exportJSON);
  const user = useAuthStore((state) => state.user);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);
  const saveStatus = useUiStore((state) => state.saveStatus);

  const [expanded, setExpanded] = useState(false);
  const [cloudChars, setCloudChars] = useState<CharacterMeta[]>([]);
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<CharacterMeta | null>(
    null,
  );
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);

  const importInputRef = useRef<HTMLInputElement>(null);

  const refreshCloudList = useCallback(async () => {
    if (!user) return;
    const list = await listCharacters(user.uid);
    setCloudChars(list);
  }, [user]);

  // Load cloud list once when user signs in (or on mount if already signed in)
  useEffect(() => {
    if (user) {
      void refreshCloudList();
    } else {
      setCloudChars([]);
    }
  }, [user, refreshCloudList]);

  // Collapse when user signs out
  useEffect(() => {
    if (!user) {
      setExpanded(false);
      onExpandedChange?.(false);
    }
  }, [user, onExpandedChange]);

  const handleToggleExpanded = () => {
    setExpanded((v) => {
      const next = !v;
      onExpandedChange?.(next);
      return next;
    });
  };

  const handleLoadCloud = async (meta: CharacterMeta) => {
    if (!user) return;
    setLoadingSlug(meta.slug);
    setFirestoreLoadInProgress(true);
    try {
      const raw = await loadCharacter(user.uid, meta.slug);
      if (!raw) return;
      const result = importJSON(JSON.stringify(raw));
      if (!result.success) {
        console.error("[CharacterSelectTile] Failed to import:", result.error);
      } else {
        setExpanded(false);
        onExpandedChange?.(false);
      }
    } finally {
      setFirestoreLoadInProgress(false);
      setLoadingSlug(null);
    }
  };

  const handleDelete = async (meta: CharacterMeta) => {
    if (!user) return;
    setDeletingSlug(meta.slug);
    await deleteCharacter(user.uid, meta.slug);
    setDeleteConfirm(null);
    setDeletingSlug(null);
    await refreshCloudList();
  };

  const handleExport = () => {
    const json = exportJSON();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${character.name || "character"}-character.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (file: File | null) => {
    if (!file) return;
    onImportError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      const json = e.target?.result as string;
      const result = importJSON(json);
      if (!result.success) {
        onImportError(result.error || "Nieprawidłowy plik postaci");
      } else {
        setExpanded(false);
        onExpandedChange?.(false);
        void refreshCloudList();
      }
      if (importInputRef.current) importInputRef.current.value = "";
    };
    reader.onerror = () => {
      onImportError("Nie udało się odczytać pliku postaci");
      if (importInputRef.current) importInputRef.current.value = "";
    };
    reader.readAsText(file);
  };

  const handleImportInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleImportFile(e.currentTarget.files?.[0] ?? null);
  };

  const isLoggedIn = isFirebaseConfigured && !!user;

  return (
    <>
      <PanelCard padding="md" className={classes.tile}>
        {/* Collapsed header — always visible */}
        <UnstyledButton
          className={classes.header}
          onClick={handleToggleExpanded}
          type="button"
        >
          <CharacterRow
            name={character.name}
            raceId={character.raceId}
            classId={character.classId}
            imageUrl={character.characterImageUrl}
            static
          />
          <div className={classes.headerRight}>
            {saveStatus === "saving" && (
              <span className={classes.saveDot} aria-label="Zapisywanie…" />
            )}
            {saveStatus === "saved" && (
              <Check
                size={12}
                className={classes.saveCheck}
                aria-label="Zapisano"
              />
            )}
            <ChevronDown
              size={16}
              className={[classes.chevron, expanded ? classes.chevronOpen : ""]
                .filter(Boolean)
                .join(" ")}
            />
          </div>
        </UnstyledButton>

        <Collapse in={expanded}>
          <Stack gap="sm" mt="sm">
            <Divider />

            {/* Cloud character list */}
            {isLoggedIn && (
              <>
                {cloudChars.length > 0 ? (
                  <Stack gap={6}>
                    {cloudChars.map((meta) => (
                      <CharacterRow
                        key={meta.slug}
                        name={meta.name}
                        raceId={meta.raceId}
                        classId={meta.classId}
                        imageUrl={meta.characterImageUrl}
                        savedAt={meta.savedAt}
                        isCurrent={meta.name === character.name}
                        isLoading={loadingSlug === meta.slug}
                        onSelect={() => void handleLoadCloud(meta)}
                        onDelete={() => setDeleteConfirm(meta)}
                      />
                    ))}
                  </Stack>
                ) : (
                  <Text size="xs" c="dimmed" ta="center" py="xs">
                    Brak zapisanych postaci w chmurze.
                  </Text>
                )}
                <Divider />
              </>
            )}

            {/* Actions */}
            <Stack gap={6}>
              <Button
                variant="subtle"
                size="compact-sm"
                leftSection={<Plus size={13} />}
                onClick={() => {
                  setExpanded(false);
                  onExpandedChange?.(false);
                  onOpenReset();
                }}
                color={isLoggedIn ? undefined : "red"}
                fullWidth
              >
                Stwórz nową postać
              </Button>

              <Group gap={6}>
                <Button
                  variant="subtle"
                  size="compact-sm"
                  leftSection={<Download size={13} />}
                  onClick={handleExport}
                  style={{ flex: 1 }}
                >
                  Eksport JSON
                </Button>
                <Button
                  variant="subtle"
                  size="compact-sm"
                  leftSection={<Upload size={13} />}
                  onClick={() => importInputRef.current?.click()}
                  style={{ flex: 1 }}
                >
                  Import JSON
                </Button>
              </Group>

              {isFirebaseConfigured && !user && (
                <>
                  <Divider />
                  <Button
                    variant="subtle"
                    size="compact-sm"
                    leftSection={<LogIn size={13} />}
                    onClick={signInWithGoogle}
                    fullWidth
                  >
                    Zaloguj przez Google
                  </Button>
                </>
              )}
            </Stack>
          </Stack>
        </Collapse>
      </PanelCard>

      <input
        ref={importInputRef}
        type="file"
        accept="application/json,.json"
        style={{ display: "none" }}
        onChange={handleImportInputChange}
      />

      {/* Delete confirmation modal */}
      <Modal
        opened={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Usuń postać z chmury"
        size="sm"
        centered
      >
        <Stack gap="md">
          <Text size="sm">
            Czy na pewno chcesz usunąć postać{" "}
            <Text component="span" fw={700}>
              {deleteConfirm?.name}
            </Text>{" "}
            z chmury? Tej operacji nie można cofnąć.
          </Text>
          <Group justify="flex-end" gap="sm">
            <Button variant="subtle" onClick={() => setDeleteConfirm(null)}>
              Anuluj
            </Button>
            <Button
              color="red"
              loading={deletingSlug === deleteConfirm?.slug}
              onClick={() => deleteConfirm && void handleDelete(deleteConfirm)}
            >
              Usuń
            </Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
}
