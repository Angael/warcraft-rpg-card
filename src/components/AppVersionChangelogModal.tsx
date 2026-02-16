import { APP_CHANGELOG, APP_VERSION } from "@/lib/appMetadata";
import type { SaveVersionStatus } from "@/store/characterStore";
import { Button, Group, Modal, Stack, Text } from "@mantine/core";
import { useState } from "react";

const DISMISSED_CHANGELOG_VERSION_KEY = "wow-rpg-dismissed-changelog-version";

const shouldOpenChangelog = (): boolean => {
  try {
    const dismissedVersion = localStorage.getItem(
      DISMISSED_CHANGELOG_VERSION_KEY,
    );
    return dismissedVersion !== APP_VERSION;
  } catch {
    return true;
  }
};

interface AppVersionChangelogModalProps {
  saveVersionStatus: SaveVersionStatus;
}

export function AppVersionChangelogModal({
  saveVersionStatus,
}: AppVersionChangelogModalProps) {
  const [opened, setOpened] = useState<boolean>(() => shouldOpenChangelog());

  const closeAndRemember = () => {
    try {
      localStorage.setItem(DISMISSED_CHANGELOG_VERSION_KEY, APP_VERSION);
    } catch {
      // ignore localStorage failures
    }
    setOpened(false);
  };

  return (
    <Modal
      opened={opened}
      onClose={closeAndRemember}
      title={`Warcraft RPG Sheet v${APP_VERSION}`}
      centered
    >
      <Stack gap="xs">
        {saveVersionStatus.isMismatch ? (
          <Text size="sm" c="red" fw={600}>
            Wykryto roznice wersji zapisu wzgledem aktualnej aplikacji.
          </Text>
        ) : null}
        {!saveVersionStatus.isCompatibleMajor ? (
          <Text size="sm" c="red" fw={600}>
            Wersja glowna zapisu jest niekompatybilna z ta aplikacja.
          </Text>
        ) : null}

        <Text size="lg" fw={700}>
          Changelog:
        </Text>
        {APP_CHANGELOG.map((entry) => (
          <Text key={entry} size="sm">
            - {entry}
          </Text>
        ))}
        <Group justify="flex-end" mt="sm">
          <Button onClick={closeAndRemember}>OK</Button>
        </Group>
      </Stack>
    </Modal>
  );
}
