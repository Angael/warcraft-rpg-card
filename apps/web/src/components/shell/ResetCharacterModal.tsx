/**
 * Why: one confirm-and-reset flow for "Stwórz nową postać", shared by the sheet and the hub
 * (previously inlined in App.tsx). Resetting flips `isCreated`, which sends the user to the wizard.
 * Use in: SheetView, HomePage.
 * Keep out: wizard logic.
 */
import { analytics } from "@/analytics";
import { useCharacterStore } from "@/store/characterStore";
import { Button, Group, Text } from "@/ui";
import { Modal } from "@mantine/core";
import { useState } from "react";

export function useResetCharacter(onAfterReset?: () => void) {
  const resetCharacter = useCharacterStore((state) => state.resetCharacter);
  const [opened, setOpened] = useState(false);

  const doReset = () => {
    resetCharacter();
    analytics.track("character_reset");
    setOpened(false);
    onAfterReset?.();
  };

  /** Mirrors the old App.tsx contract: skipConfirm when the character is safely in the cloud. */
  const requestReset = (skipConfirm = false) => {
    if (skipConfirm) {
      doReset();
      return;
    }
    setOpened(true);
  };

  const modal = (
    <Modal
      opened={opened}
      onClose={() => setOpened(false)}
      title="Stwórz nową postać"
      centered
    >
      <Text className="mb-4">
        Czy na pewno chcesz zresetować postać? Wszystkie dane zostaną utracone.
      </Text>
      <Group justify="flex-end">
        <Button variant="default" onClick={() => setOpened(false)}>
          Anuluj
        </Button>
        <Button tone="danger" onClick={doReset}>
          Resetuj
        </Button>
      </Group>
    </Modal>
  );

  return { requestReset, modal };
}
