import { analytics } from "@/analytics";
import { UiTile } from "@/components/UiTile";
import { CharacterRow } from "@/components/characters/CharacterRow";
import { RemoteCharacterImportPanel } from "@/components/creation/RemoteCharacterImportPanel";
import { EmberwakeLoader } from "@/components/loading/EmberwakeLoader";
import { isFirebaseConfigured } from "@/lib/firebase";
import { useCharacterStore } from "@/store/characterStore";
import {
  type CharacterMeta,
  loadCharacter,
  nameToSlug,
  useFirestoreCharacterListStore,
} from "@/store/firestoreCharacterRepository";
import { setFirestoreLoadInProgress } from "@/store/persistence/characterSync";
import { useAuthStore } from "@/store/useAuthStore";
import { Box, Button, Group, Modal, Stack, Text } from "@mantine/core";
import { BookOpen } from "lucide-react";
import { type ChangeEvent, memo, useCallback, useRef, useState } from "react";
import { AuthButton } from "../AuthButton";
import classes from "../CharacterCreationWizard.module.css";

interface WizardImportPanelProps {
  onComplete: () => void;
  importError?: string | null;
  onImportError?: (message: string | null) => void;
}

export const WizardImportPanel = memo(function WizardImportPanel({
  onComplete,
  importError,
  onImportError,
}: WizardImportPanelProps) {
  const importInputRef = useRef<HTMLInputElement>(null);
  const importJSON = useCharacterStore((state) => state.importJSON);
  const user = useAuthStore((state) => state.user);
  const cloudChars = useFirestoreCharacterListStore(
    (state) => state.characters,
  );
  const isCloudListLoading = useFirestoreCharacterListStore(
    (state) => state.isFetching,
  );

  const [loadingCloudKey, setLoadingCloudKey] = useState<string | null>(null);
  const [importConfirmJson, setImportConfirmJson] = useState<string | null>(
    null,
  );
  const [importConfirmName, setImportConfirmName] = useState("");

  const handleImportCharacter = useCallback(
    (file: File | null) => {
      if (!file) return;
      onImportError?.(null);

      const reader = new FileReader();
      reader.onload = (event) => {
        const json = event.target?.result as string;
        const applyImport = (payload: string) => {
          const result = importJSON(payload);
          if (!result.success) {
            onImportError?.(result.error || "Nieprawidłowy plik postaci");
          } else {
            analytics.track("character_loaded", { source: "file" });
            onComplete();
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

        if (importInputRef.current) {
          importInputRef.current.value = "";
        }
      };
      reader.onerror = () => {
        onImportError?.("Nie udało się odczytać pliku postaci");
        if (importInputRef.current) {
          importInputRef.current.value = "";
        }
      };

      reader.readAsText(file);
    },
    [cloudChars, importJSON, onComplete, onImportError],
  );

  const handleImportInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0] ?? null;
    handleImportCharacter(file);
  };

  const handleLoadCloudCharacter = useCallback(
    async (meta: CharacterMeta, ownerUid = user?.uid) => {
      if (!ownerUid) return;
      onImportError?.(null);
      setLoadingCloudKey(`${ownerUid}:${meta.slug}`);
      setFirestoreLoadInProgress(true);
      try {
        const raw = await loadCharacter(ownerUid, meta.slug);
        if (!raw) {
          onImportError?.("Nie udało się pobrać postaci z chmury");
          return;
        }

        const result = importJSON(JSON.stringify(raw));
        if (!result.success) {
          onImportError?.(result.error || "Nieprawidłowy zapis postaci");
          return;
        }

        analytics.track("character_loaded", { source: "cloud" });
        onComplete();
      } finally {
        setFirestoreLoadInProgress(false);
        setLoadingCloudKey(null);
      }
    },
    [importJSON, onComplete, onImportError, user],
  );

  return (
    <>
      <UiTile collapsible={false}>
        <input
          ref={importInputRef}
          type="file"
          accept="application/json,.json"
          className={classes.hiddenFileInput}
          onChange={handleImportInputChange}
        />

        <Group justify="space-between" align="center" gap="md">
          <Box>
            <Text className={classes.overline}>Warcraft RPG 10.1.0</Text>
            <Text fw={800} size="xl">
              Kreator postaci
            </Text>
          </Box>
          <Group gap="xs">
            <AuthButton />
            <Button
              variant="default"
              onClick={() => importInputRef.current?.click()}
            >
              Importuj postać
            </Button>
            <Button
              component="a"
              href="/Warcraft-RPG-10.1.0.pdf"
              download="Warcraft-RPG-10.1.0.pdf"
              variant="light"
              leftSection={<BookOpen size={16} />}
            >
              Pobierz podręcznik RPG
            </Button>
          </Group>
        </Group>
      </UiTile>

      {isFirebaseConfigured ? (
        <UiTile collapsible={false}>
          <Stack gap="sm">
            <Text fw={700} size="sm">
              Wczytaj postać z chmury
            </Text>
            {!user ? (
              <Text c="dimmed" size="sm">
                Zaloguj się przez Google, aby zobaczyć zapisane postacie.
              </Text>
            ) : isCloudListLoading ? (
              <EmberwakeLoader compact label="Wczytywanie zapisów z chmury…" />
            ) : cloudChars.length === 0 ? (
              <Text c="dimmed" size="sm">
                Brak zapisanych postaci w chmurze.
              </Text>
            ) : (
              <Stack gap={6}>
                {cloudChars.map((meta) => (
                  <CharacterRow
                    key={meta.slug}
                    name={meta.name}
                    raceId={meta.raceId}
                    classId={meta.classId}
                    imageUrl={meta.characterImageUrl}
                    savedAt={meta.savedAt}
                    isLoading={loadingCloudKey === `${user.uid}:${meta.slug}`}
                    onSelect={() => void handleLoadCloudCharacter(meta)}
                  />
                ))}
              </Stack>
            )}

            {user ? (
              <RemoteCharacterImportPanel
                loadingCloudKey={loadingCloudKey}
                onLoadCharacter={(meta, ownerUid) =>
                  void handleLoadCloudCharacter(meta, ownerUid)
                }
              />
            ) : null}
          </Stack>
        </UiTile>
      ) : null}

      {importError ? (
        <Text c="red" size="sm">
          {importError}
        </Text>
      ) : null}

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
                  onImportError?.(result.error || "Nieprawidłowy plik postaci");
                } else {
                  analytics.track("character_loaded", { source: "file" });
                  onComplete();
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
    </>
  );
});
