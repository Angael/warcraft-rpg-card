/** Backpack text and alchemy stock on the equipment and battle tabs. */
import { AlchemyInventoryList } from "@/components/alchemy/AlchemyInventoryList";
import {
  FormulaBreakdown,
  useFormulaValues,
} from "@/components/shared/FormulaText";
import { equipmentResult, parseBackpackNotes } from "@/lib/backpackNotes";
import type { FormulaValues } from "@/lib/formula";
import { useCharacterStore } from "@/store/characterStore";
import { Stack, TextPad, type TextPadMark, UiTile } from "@/ui";
import { Backpack } from "lucide-react";
import { useCallback } from "react";
import { EquipmentBonus } from "./EquipmentBonus";

const decimal = (n: number) => String(n).replace(".", ",");

function backpackMarks(
  notes: string,
  values: FormulaValues | null,
): TextPadMark[] {
  return parseBackpackNotes(notes, values).map((token): TextPadMark => {
    const range = { start: token.start, end: token.end };
    if (token.kind === "weight")
      return {
        ...range,
        tone: "info",
        tooltip: `Waga ${decimal(token.weight)} j, liczona do obciążenia`,
      };
    if (token.kind === "bonus")
      return {
        ...range,
        tone: "magic",
        control: (edit) => <EquipmentBonus bonus={token} edit={edit} />,
      };
    return {
      ...range,
      tone: "accent",
      display: equipmentResult(token.segment),
      tooltip: <FormulaBreakdown segment={token.segment} />,
    };
  });
}

export function InventoryTile() {
  const inventoryNotes = useCharacterStore(
    (state) => state.character.equipment.inventoryNotes,
  );
  const updateInventoryNotes = useCharacterStore(
    (state) => state.updateInventoryNotes,
  );
  const values = useFormulaValues();
  const marks = useCallback(
    (notes: string) => backpackMarks(notes, values),
    [values],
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
