/**
 * Why: one hook for the weapon a basic attack or shot uses, so the basic action rows and the attack
 * tile read and set the same saved pick (weapon-scoped combat bonuses then count in both).
 * Use in: BasicActionsTile, AttackTile. Selection logic: `attackWeaponPick` (domain/combat/combatChance).
 */
import {
  type AttackWeaponPick,
  attackWeaponPick,
} from "@/domain/combat/combatChance";
import { useCharacterStore } from "@/store/characterStore";

export const useAttackWeapon = (
  kind: "basicAttack" | "basicShot",
): AttackWeaponPick & {
  pick: (weapon: AttackWeaponPick["weapons"][number]) => void;
} => {
  const weapons = useCharacterStore((state) => state.character.weapons);
  const attackWeapons = useCharacterStore(
    (state) => state.character.attackWeapons,
  );
  const setAttackWeapon = useCharacterStore((state) => state.setAttackWeapon);
  return {
    ...attackWeaponPick({ weapons, attackWeapons }, kind),
    pick: (weapon) => setAttackWeapon(kind, weapons.indexOf(weapon)),
  };
};
