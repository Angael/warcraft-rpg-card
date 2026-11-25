import { analytics } from "@/analytics";
import { BetterTooltip } from "@/components/ui/BetterTooltip";
import { PanelCard } from "@/components/ui/PanelCard";
import { CLASS_NAME } from "@/data/classes";
import { RACE_NAME } from "@/data/races";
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
  UnstyledButton,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import {
  Check,
  ChevronDown,
  Download,
  LogIn,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import { type ChangeEvent, useEffect, useRef, useState } from "react";
import classes from "./CharacterSelectTile.module.css";

interface CharacterSelectTileProps {
  onOpenReset: (skipConfirm?: boolean) => void;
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

export interface CharacterRowProps {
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

export function CharacterRow({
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
            <BetterTooltip label="Usuń z chmury">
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
            </BetterTooltip>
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
  const cloudChars = useFirestoreCharacterListStore(
    (state) => state.characters,
  );

  const [expanded, setExpanded] = useState(false);
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<CharacterMeta | null>(
    null,
  );
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);
  const [importConfirmJson, setImportConfirmJson] = useState<string | null>(
    null,
  );
  const [importConfirmName, setImportConfirmName] = useState<string>("");

  const importInputRef = useRef<HTMLInputElement>(null);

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
      if (!raw) {
        notifications.show({
          color: "red",
          title: "Błąd wczytywania",
          message: "Nie znaleziono postaci w chmurze.",
          autoClose: 5000,
        });
        return;
      }
      const result = importJSON(JSON.stringify(raw));
      if (!result.success) {
        console.error("[CharacterSelectTile] Failed to import:", result.error);
        notifications.show({
          color: "red",
          title: "Błąd wczytywania",
          message: result.error || "Nie udało się wczytać postaci z chmury.",
          autoClose: 5000,
        });
      } else {
        analytics.track("character_loaded", { source: "cloud" });
        setExpanded(false);
        onExpandedChange?.(false);
      }
    } catch {
      notifications.show({
        color: "red",
        title: "Błąd wczytywania",
        message: "Nie udało się wczytać postaci z chmury. Sprawdź połączenie.",
        autoClose: 5000,
      });
    } finally {
      setFirestoreLoadInProgress(false);
      setLoadingSlug(null);
    }
  };

  const handleDelete = async (meta: CharacterMeta) => {
    if (!user) return;
    setDeletingSlug(meta.slug);
    await deleteCharacter(user.uid, meta.slug);
    analytics.track("character_deleted");
    setDeleteConfirm(null);
    setDeletingSlug(null);
  };

  const handleExport = () => {
    const json = exportJSON();
    analytics.track("character_exported");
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
      const applyImport = (payload: string) => {
        const result = importJSON(payload);
        if (!result.success) {
          onImportError(result.error || "Nieprawidłowy plik postaci");
        } else {
          analytics.track("character_loaded", { source: "file" });
          setExpanded(false);
          onExpandedChange?.(false);
        }
      };
      const getImportedCharacterName = (payload: string): string | null => {
        try {
          const parsed = JSON.parse(payload) as Record<string, unknown>;
          const record =
            parsed.character && typeof parsed.character === "object"
              ? (parsed.character as Record<string, unknown>)
              : parsed;
          const name = record.name;
          if (typeof name !== "string") return null;
          const trimmed = name.trim();
          return trimmed.length > 0 ? trimmed : null;
        } catch {
          return null;
        }
      };

      const importedName = getImportedCharacterName(json);
      const duplicateExists =
        Boolean(importedName) &&
        cloudChars.some(
          (meta) => meta.slug === nameToSlug(importedName ?? "unnamed"),
        );
      if (duplicateExists) {
        setImportConfirmName(importedName ?? "tej nazwie");
        setImportConfirmJson(json);
      } else {
        applyImport(json);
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
  const currentCharacterSlug = nameToSlug(character.name || "unnamed");
  const otherCloudChars = cloudChars.filter(
    (meta) => meta.slug !== currentCharacterSlug,
  );
  const isCurrentCharacterSavedInCloud =
    isLoggedIn && cloudChars.some((meta) => meta.slug === currentCharacterSlug);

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
                {otherCloudChars.length > 0 ? (
                  <Stack gap={6}>
                    {otherCloudChars.map((meta) => (
                      <CharacterRow
                        key={meta.slug}
                        name={meta.name}
                        raceId={meta.raceId}
                        classId={meta.classId}
                        imageUrl={meta.characterImageUrl}
                        savedAt={meta.savedAt}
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
                  onOpenReset(isCurrentCharacterSavedInCloud);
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
        opened={importConfirmJson !== null}
        onClose={() => {
          setImportConfirmJson(null);
          setImportConfirmName("");
        }}
        title="Nadpisać postać w chmurze?"
        size="sm"
        centered
      >
        <Stack gap="md">
          <Text size="sm">
            W chmurze istnieje już postać o nazwie{" "}
            <Text component="span" fw={700}>
              {importConfirmName}
            </Text>
            . Import może ją nadpisać po automatycznym zapisie. Kontynuować?
          </Text>
          <Group justify="flex-end" gap="sm">
            <Button
              variant="subtle"
              onClick={() => {
                setImportConfirmJson(null);
                setImportConfirmName("");
              }}
            >
              Anuluj
            </Button>
            <Button
              color="red"
              onClick={() => {
                if (!importConfirmJson) return;
                const result = importJSON(importConfirmJson);
                if (!result.success) {
                  onImportError(result.error || "Nieprawidłowy plik postaci");
                } else {
                  analytics.track("character_loaded", { source: "file" });
                  setExpanded(false);
                  onExpandedChange?.(false);
                }
                setImportConfirmJson(null);
                setImportConfirmName("");
              }}
            >
              Importuj mimo to
            </Button>
          </Group>
        </Stack>
      </Modal>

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
