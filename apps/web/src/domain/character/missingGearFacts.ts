/** Inventory choices still needed to evaluate an owned entry's grants on the sheet. */
import { GEAR_REWARDS, HANDBOOK_GRANTS } from "@wrpg/handbook";
import type { gearFacts } from "./gearFacts";

export type MissingGearFact = "armorKind" | "weaponKind" | "inUse" | "magical";

export function missingGearFacts(
  ids: Iterable<string>,
  facts: ReturnType<typeof gearFacts> | undefined,
) {
  const missing: Partial<Record<string, MissingGearFact>> = {};
  if (!facts) return missing;
  for (const id of ids) {
    for (const grant of HANDBOOK_GRANTS.grants[id] ?? []) {
      const gear = "when" in grant ? grant.when?.gear : undefined;
      const scale = "per" in grant ? grant.per?.of : undefined;
      if (
        (gear === "noLightArmor" ||
          gear === "allCloth" ||
          gear === "allLeather" ||
          gear === "lightOrPlate" ||
          scale === "leatherPieces" ||
          scale === "clothPieces") &&
        facts.missingArmorKind
      )
        missing[id] = "armorKind";
      if (
        (gear === "allMagical" || scale === "magicalItems") &&
        facts.hasUsedGear &&
        !facts.magicalItems
      )
        missing[id] = "magical";
      if (
        (gear === "shield" || gear === "twoShields") &&
        facts.candidates.includes("shield")
      )
        missing[id] = "inUse";
      if (
        GEAR_REWARDS.some((reward) => reward === gear) &&
        (facts.candidates.includes("melee") ||
          facts.candidates.includes("other"))
      )
        missing[id] = "inUse";
      if (gear === "hammer" || gear === "staff" || gear === "twoHandedMelee") {
        if (facts.candidates.includes("melee")) missing[id] = "inUse";
        if (facts.missingWeaponKind) missing[id] = "weaponKind";
      }
    }
  }
  return missing;
}
