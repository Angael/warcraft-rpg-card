/**
 * Why: the backpack: one free-text page, edited in place, plus the alchemy stock kept by the Alchemy tab.
 * What the sheet reads in the text is highlighted (`lib/backpackNotes`): weights ("0,5 j", counted in the
 * load), formulas ("INT/15", "1/10 INT", "STR", shown as this character's number while reading) and item
 * bonuses ("+7 INT").
 * Use in: EquipmentTab, BattleTab.
 */
import { AlchemyInventoryList } from "@/components/alchemy/AlchemyInventoryList";
import { useCharacterStore } from "@/store/characterStore";
import { Stack, TextPad, UiTile } from "@/ui";
import { Backpack } from "lucide-react";
import { useBackpackMarks } from "./backpackMarks";

export function InventoryTile() {
  const inventoryNotes = useCharacterStore(
    (state) => state.character.equipment.inventoryNotes,
  );
  const updateInventoryNotes = useCharacterStore(
    (state) => state.updateInventoryNotes,
  );
  const marks = useBackpackMarks();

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
          placeholder="Przedmioty, zasoby, notatki… Waga wpisana jako „0,5 j” liczy się do obciążenia; „INT/15” albo „1/10 INT” pokaże wynik."
          minRows={6}
          value={inventoryNotes}
          onChange={updateInventoryNotes}
          marks={marks}
        />
        <AlchemyInventoryList />
      </Stack>
    </UiTile>
  );
}
