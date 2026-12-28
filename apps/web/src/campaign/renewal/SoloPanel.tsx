/** Player-controlled turn boundaries in battle mode, only outside campaigns. */
import { Button, Group, Stack, Text } from "@/ui";
import { StepForward, Swords } from "lucide-react";
import { type OwnRenewal, useOwnRenewal } from "./useOwnRenewal";

export function SoloPanel() {
  const own = useOwnRenewal();
  return own.solo ? <SoloControls own={own} /> : null;
}
export function SoloControls({
  own: { state, onSend, sheet },
}: { own: OwnRenewal }) {
  const combat = state?.combat;
  return (
    <Stack gap={4}>
      <Group justify="space-between" gap="xs">
        {combat ? (
          <>
            <Text weight="semibold" size="sm">
              Tura {combat.round}
            </Text>
            <Group gap="xs">
              <Button
                size="compact-sm"
                variant="subtle"
                tone="neutral"
                onClick={() => void onSend({ type: "endCombat" })}
              >
                Zakończ walkę
              </Button>
              <Button
                size="compact-sm"
                leftSection={<StepForward size={14} />}
                onClick={() => void onSend({ type: "endTurn", ...combat })}
              >
                Następna tura
              </Button>
            </Group>
          </>
        ) : (
          <Button
            size="compact-sm"
            variant="light"
            leftSection={<Swords size={14} />}
            onClick={() => void onSend({ type: "startCombat" })}
          >
            Zacznij walkę bez kampanii
          </Button>
        )}
      </Group>
      <Text size="xs" color="muted">
        {combat
          ? sheet.facts.current.rage !== undefined
            ? "Koniec walki zeruje Gniew i usuwa liczniki."
            : "Koniec walki usuwa przypomnienia."
          : "Początek walki i każda tura odnawiają zasoby."}{" "}
        Licznik działa do przeładowania lub zmiany postaci.
      </Text>
    </Stack>
  );
}
