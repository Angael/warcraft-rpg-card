/** Facts the grant walk can know from explicit equipment choices. Never infer a held item from its name. */
import type { GearItem } from "@/types/schemas";
import {
  GEAR_REWARDS,
  type GearCondition,
  MAGICAL_REWARDS,
} from "@wrpg/handbook";
import { isOnCharacter, isWeapon, isWorn } from "./gear";

export const heldReward = (item: GearItem) =>
  (item.type === "other" || item.type === "melee") &&
  item.rewardId &&
  GEAR_REWARDS.includes(item.rewardId)
    ? item.rewardId
    : undefined;
export const magicalReward = (item: GearItem) => {
  const id = heldReward(item);
  return !!id && MAGICAL_REWARDS.has(id);
};
export const isMagicGear = (item: GearItem) =>
  item.magical || magicalReward(item);
export const inUse = (item: GearItem) =>
  item.count > 0 &&
  isOnCharacter(item) &&
  (item.type === "armor"
    ? isWorn(item)
    : item.inUse === true &&
      item.type !== "potion" &&
      (item.type !== "other" || !!item.magical || !!heldReward(item)));

export const shieldBlock = (item: GearItem) =>
  item.blockChance ??
  Number(/(\d+)\s*%\s*na\s*„?blok/i.exec(item.notes)?.[1] ?? 0);

export function gearFacts(items: readonly GearItem[]) {
  const used = items.filter(inUse);
  const armor = used.filter((item) => item.type === "armor");
  const conditions = new Set<GearCondition>();
  if (!armor.some((item) => item.slot === "Tułów")) conditions.add("bareChest");
  if (
    armor.some(
      (item) => item.armorKind === "light" || item.armorKind === "plate",
    )
  )
    conditions.add("lightOrPlate");
  if (armor.every((item) => item.armorKind && item.armorKind !== "light"))
    conditions.add("noLightArmor");
  if (armor.length && armor.every((item) => item.armorKind === "cloth"))
    conditions.add("allCloth");
  if (armor.length && armor.every((item) => item.armorKind === "leather"))
    conditions.add("allLeather");
  if (used.length && used.every(isMagicGear)) conditions.add("allMagical");
  if (used.filter((item) => item.type === "shield").length === 2)
    conditions.add("twoShields");
  if (!used.some((item) => item.type === "shield")) conditions.add("noShield");
  for (const item of used) {
    const reward = heldReward(item);
    if (reward) conditions.add(reward);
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
    candidates: used.some((item) => isWeapon(item.type) || heldReward(item))
      ? []
      : items
          .filter((item) => item.count > 0 && isOnCharacter(item))
          .map((item) => item.type),
    magicalItems: used.filter(isMagicGear).length,
    leatherPieces: armor.filter((item) => item.armorKind === "leather").length,
    clothPieces: armor.filter((item) => item.armorKind === "cloth").length,
  };
}
