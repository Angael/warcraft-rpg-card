/**
 * Why: signing out waits for the pending cloud save (#82); when that save fails, signing out would lose the
 * player's last edits, so they choose: try again, stay signed in, or sign out anyway.
 * Use in: AppFrame (one host for every sign-out button). `SignOutUnsavedDialogView` is the presentational part.
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { useAuthStore } from "@/store/useAuthStore";
import { Button, Group, Stack, Text } from "@/ui";

export function SignOutUnsavedDialogView({
  opened,
  retrying,
  onRetry,
  onStay,
  onSignOutAnyway,
}: {
  opened: boolean;
  /** The retry is sending the save. */
  retrying: boolean;
  onRetry: () => void;
  onStay: () => void;
  onSignOutAnyway: () => void;
}) {
  return (
    <ResponsiveDialog
      size="md"
      opened={opened}
      onClose={() => {
        if (!retrying) onStay();
      }}
      title="Ostatnie zmiany nie są zapisane"
    >
      <Stack gap="md">
        <Text size="sm">
          Nie udało się zapisać postaci w chmurze. Jeśli wylogujesz się teraz,
          ostatnie zmiany przepadną. Sprawdź połączenie i spróbuj ponownie.
        </Text>
        <Group justify="flex-end" gap="sm">
          <Button
            tone="danger"
            variant="subtle"
            disabled={retrying}
            onClick={onSignOutAnyway}
          >
            Wyloguj mimo to
          </Button>
          <Button variant="default" disabled={retrying} onClick={onStay}>
            Anuluj
          </Button>
          <Button loading={retrying} onClick={onRetry}>
            Spróbuj ponownie
          </Button>
        </Group>
      </Stack>
    </ResponsiveDialog>
  );
}

export function SignOutUnsavedDialog() {
  const state = useAuthStore((s) => s.signOutState);
  const signOut = useAuthStore((s) => s.signOut);
  const cancelSignOut = useAuthStore((s) => s.cancelSignOut);
  return (
    <SignOutUnsavedDialogView
      opened={state === "unsaved" || state === "retrying"}
      retrying={state === "retrying"}
      onRetry={() => void signOut()}
      onStay={cancelSignOut}
      onSignOutAnyway={() => void signOut({ force: true })}
    />
  );
}
