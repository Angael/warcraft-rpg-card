/**
 * Why: the backpack: one free-text page, edited in place (weights written as "0,5j" count towards the load),
 * plus the alchemy stock kept by the Alchemy tab.
 * Use in: EquipmentTab, BattleTab.
 */
import { AlchemyInventoryList } from "@/components/alchemy/AlchemyInventoryList";
import { useCharacterStore } from "@/store/characterStore";
import { Stack, TextPad, UiTile } from "@/ui";
import { Backpack } from "lucide-react";

export function InventoryTile() {
  const inventoryNotes = useCharacterStore(
    (state) => state.character.equipment.inventoryNotes,
  );
  const updateInventoryNotes = useCharacterStore(
    (state) => state.updateInventoryNotes,
  );

  return (
    <UiTile
      title="Plecak"
      titleIcon={<Backpack size={18} />}
      collapsible={false}
    >
      <Stack gap="sm">
        <TextPad
          label="Przedmioty i ekwipunek"
          hideLabel
          placeholder="Przedmioty, zasoby, notatki… Waga wpisana jako „0,5j” liczy się do obciążenia."
          minRows={6}
          value={inventoryNotes}
          onChange={updateInventoryNotes}
        />
        <AlchemyInventoryList />
      </Stack>
    </UiTile>
  );
}
