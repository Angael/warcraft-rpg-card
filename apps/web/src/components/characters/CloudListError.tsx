/** Shared by the roster and campaign invites when the cloud list could not be loaded. */
import {
  fetchCharactersForUser,
  useCloudCharacterListStore,
} from "@/store/cloudCharacterRepository";
import { Button, EmptyState } from "@/ui";
export function CloudListError({ userId }: { userId: string }) {
  const busy = useCloudCharacterListStore((state) => state.isFetching);
  return (
    <EmptyState
      framed
      title="Nie udało się pobrać listy postaci"
      action={
        <Button
          variant="light"
          disabled={busy}
          onClick={() => void fetchCharactersForUser(userId)}
        >
          Spróbuj ponownie
        </Button>
      }
    />
  );
}
