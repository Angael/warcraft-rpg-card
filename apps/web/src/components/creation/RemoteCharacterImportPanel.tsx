import { CharacterRow } from "@/components/characters/CharacterRow";
import {
  type CharacterMeta,
  readCharacterMetasForUser,
} from "@/store/firestoreCharacterRepository";
import { Button, Group, Stack, Text, TextInput } from "@mantine/core";
import { memo, useCallback, useState } from "react";

interface RemoteCharacterImportPanelProps {
  loadingCloudKey: string | null;
  onLoadCharacter: (meta: CharacterMeta, ownerUid: string) => void;
}

export const RemoteCharacterImportPanel = memo(
  function RemoteCharacterImportPanel({
    loadingCloudKey,
    onLoadCharacter,
  }: RemoteCharacterImportPanelProps) {
    const [remoteUid, setRemoteUid] = useState("");
    const [remoteChars, setRemoteChars] = useState<CharacterMeta[]>([]);
    const [isRemoteLoading, setIsRemoteLoading] = useState(false);
    const [remoteError, setRemoteError] = useState<string | null>(null);

    const handleFetchRemoteCharacters = useCallback(async () => {
      const uid = remoteUid.trim();
      if (!uid) {
        setRemoteError("Podaj UID gracza.");
        setRemoteChars([]);
        return;
      }

      setRemoteError(null);
      setIsRemoteLoading(true);
      try {
        const metas = await readCharacterMetasForUser(uid);
        setRemoteChars(metas);
        if (metas.length === 0) {
          setRemoteError(
            "Nie znaleziono postaci albo brak uprawnień do odczytu.",
          );
        }
      } finally {
        setIsRemoteLoading(false);
      }
    }, [remoteUid]);

    const ownerUid = remoteUid.trim();

    return (
      <Stack gap="xs" mt="sm">
        <Text fw={700} size="sm">
          Wczytaj postać innego gracza
        </Text>
        <Group gap="xs" align="flex-end">
          <TextInput
            label="Firebase UID"
            placeholder="np. cnuD7XUibObAgBQN17IUo48Bnt73"
            value={remoteUid}
            onChange={(event) => setRemoteUid(event.currentTarget.value)}
            style={{ flex: 1 }}
          />
          <Button
            variant="light"
            loading={isRemoteLoading}
            onClick={() => void handleFetchRemoteCharacters()}
          >
            Pokaż
          </Button>
        </Group>
        {remoteError ? (
          <Text c="dimmed" size="sm">
            {remoteError}
          </Text>
        ) : null}
        {remoteChars.length > 0 ? (
          <Stack gap={6}>
            {remoteChars.map((meta) => (
              <CharacterRow
                key={`${ownerUid}:${meta.slug}`}
                name={meta.name}
                raceId={meta.raceId}
                classId={meta.classId}
                imageUrl={meta.characterImageUrl}
                savedAt={meta.savedAt}
                isLoading={loadingCloudKey === `${ownerUid}:${meta.slug}`}
                onSelect={() => onLoadCharacter(meta, ownerUid)}
              />
            ))}
          </Stack>
        ) : null}
      </Stack>
    );
  },
);
