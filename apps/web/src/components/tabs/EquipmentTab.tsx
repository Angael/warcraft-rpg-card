/** All gear is edited in one inventory. Money and load stay visible alongside it. */
import { InventoryTile } from "@/components/equipment/InventoryTile";
import { LoadTile } from "@/components/equipment/LoadTile";
import { PurseTile } from "@/components/equipment/PurseTile";
import { Stack } from "@/ui";
import s from "./EquipmentTab.module.css";

export function EquipmentTab() {
  return (
    <div className={s.layout}>
      <InventoryTile />
      <Stack gap="md" className={s.worn}>
        <PurseTile />
        <LoadTile />
      </Stack>
    </div>
  );
}
