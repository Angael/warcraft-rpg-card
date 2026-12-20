/** All gear is edited in one inventory. Money and load stay in short tiles above it. */
import { InventoryTile } from "@/components/equipment/InventoryTile";
import { LoadTile } from "@/components/equipment/LoadTile";
import { PurseTile } from "@/components/equipment/PurseTile";
import s from "./EquipmentTab.module.css";

export function EquipmentTab() {
  return (
    <div className={s.layout}>
      <PurseTile />
      <LoadTile />
      <div className={s.inventory}>
        <InventoryTile />
      </div>
    </div>
  );
}
