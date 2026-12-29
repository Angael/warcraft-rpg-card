/** Facts the grant walk can know from explicit equipment choices. Never infer a held item from its name. */
import type { GearItem } from "@/types/schemas";
import type { GearCondition } from "@wrpg/handbook";
import { isOnCharacter, isWeapon, isWorn } from "./gear";

export const inUse = (item: GearItem) =>
  item.count > 0 &&
  isOnCharacter(item) &&
  (item.type === "armor"
    ? isWorn(item)
    : item.inUse === true &&
      item.type !== "potion" &&
      (item.type !== "other" || !!item.magical));

export const shieldBlock = (item: GearItem) =>
  item.blockChance ??
  Number(/(\d+)\s*%\s*na\s*„?blok/i.exec(item.notes)?.[1] ?? 0);

export function gearFacts(items: readonly GearItem[]) {
  const used = items.filter(inUse);
  const armor = used.filter((item) => item.type === "armor");
  const conditions = new Set<GearCondition>();
  if (!armor.some((item) => item.slot === "Tułów")) conditions.add("bareChest");
  if (armor.every((item) => item.armorKind && item.armorKind !== "light"))
    conditions.add("noLightArmor");
  if (armor.length && armor.every((item) => item.armorKind === "cloth"))
    conditions.add("allCloth");
  if (armor.length && armor.every((item) => item.armorKind === "leather"))
    conditions.add("allLeather");
  if (used.length && used.every((item) => item.magical))
    conditions.add("allMagical");
  for (const item of used) {
    if (item.type === "shield") conditions.add("shield");
    if (item.type === "melee") {
      if (item.twoHanded) conditions.add("twoHandedMelee");
      if (item.weaponKind === "hammer" || item.weaponKind === "staff")
        conditions.add(item.weaponKind);
    }
  }
  return {
    conditions,
    missingArmorKind: armor.some((item) => !item.armorKind),
    missingWeaponKind: used.some(
      (item) => item.type === "melee" && !item.weaponKind,
    ),
    hasUsedGear: used.length > 0,
    candidates: used.some((item) => isWeapon(item.type))
      ? []
      : items
          .filter((item) => item.count > 0 && isOnCharacter(item))
          .map((item) => item.type),
    magicalItems: used.filter((item) => item.magical).length,
    clothPieces: armor.filter((item) => item.armorKind === "cloth").length,
  };
}
