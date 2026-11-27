import { AlchemyInventoryList } from "@/components/alchemy/AlchemyInventoryList";
import { Stack } from "@/components/ui/primitives";
import { useCharacterStore } from "@/store/characterStore";
import { Textarea } from "@mantine/core";
import { memo } from "react";

export const ItemsTable = memo(function ItemsTable() {
  const inventoryNotes = useCharacterStore(
    (state) => state.character.equipment.inventoryNotes,
  );
  const updateInventoryNotes = useCharacterStore(
    (state) => state.updateInventoryNotes,
  );

  return (
    <Stack gap="sm">
      <Textarea
        placeholder="Wpisz cały ekwipunek postaci (przedmioty, zasoby, notatki)..."
        autosize
        minRows={12}
        value={inventoryNotes}
        onChange={(event) => updateInventoryNotes(event.currentTarget.value)}
      />
      <AlchemyInventoryList />
    </Stack>
  );
});
