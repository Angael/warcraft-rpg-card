/**
 * Why: an item goes away with one click, so the toast can bring it back to its place.
 * Use in: GearRow and AlchemyRow.
 */
import { useCharacterStore } from "@/store/characterStore";
import type { GearItem } from "@/types/schemas";
import { Button, closeToast, showToast } from "@/ui";

export function useRemoveGear(item: GearItem, name: string) {
  const { id } = item;
  return () => {
    const { gear } = useCharacterStore.getState().character;
    const index = gear.findIndex((other) => other.id === id);
    useCharacterStore.getState().removeGear(id);
    const toast = `gear-removed-${id}`;
    showToast({
      id: toast,
      title: `Usunięto: ${name}`,
      autoClose: 8000,
      message: (
        <Button
          size="compact-sm"
          variant="light"
          onClick={() => {
            useCharacterStore.getState().addGear(item, index);
            closeToast(toast);
          }}
        >
          Cofnij
        </Button>
      ),
    });
  };
}
