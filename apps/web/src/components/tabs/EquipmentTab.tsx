/**
 * Why: what the character owns: things with rules and text on the left (weapons, backpack), what they wear and
 * carry on the right (purse, armour, load). Values are read here; each tile owns its editor.
 */
import { ArmorTile } from "@/components/equipment/ArmorTile";
import { InventoryTile } from "@/components/equipment/InventoryTile";
import { LoadTile } from "@/components/equipment/LoadTile";
import { PurseTile } from "@/components/equipment/PurseTile";
import { WeaponsTile } from "@/components/weapons/WeaponsTile";
import { Stack } from "@/ui";
import s from "./EquipmentTab.module.css";

export function EquipmentTab() {
  return (
    <div className={s.layout}>
      <Stack gap="md">
        <WeaponsTile />
        <InventoryTile />
      </Stack>
      <Stack gap="md" className={s.worn}>
        <PurseTile />
        <ArmorTile />
        <LoadTile />
      </Stack>
    </div>
  );
}
