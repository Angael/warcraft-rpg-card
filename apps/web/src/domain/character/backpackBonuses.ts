/**
 * Equipment choices belong to the notes they annotate. Only offsets are saved.
 * Rebuild modifiers for the sheet and remap intact tokens when editing a description.
 */
import { type BackpackToken, parseBackpackNotes } from "@/lib/backpackNotes";
import type { Character } from "@/types/character";
import { CHARACTERISTICS, type Characteristic } from "@/types/enums";
import type { EngineModifier } from "@/types/modifiers";

type Bonus = Extract<BackpackToken, { kind: "bonus" }>;
const formulaValues = Object.fromEntries(
  [...CHARACTERISTICS, "MBB", "MBS", "SM", "UM", "LVL"].map((key) => [key, 0]),
);
const bonusesIn = (text: string) =>
  parseBackpackNotes(text, formulaValues).filter((t) => t.kind === "bonus");

export function targetsFor({
  token,
  amount,
}: Bonus): EngineModifier["target"][] {
  if (!Number.isSafeInteger(amount)) return [];
  switch (token) {
    case "SM":
    case "MBB":
    case "MBS":
    case "LVL":
      return [];
    case "UM":
      return [{ kind: "um" }];
    case "criticalChance":
      return [{ kind: "criticalChance" }];
    case "speed":
      return [{ kind: "speed" }];
    case "all":
      return CHARACTERISTICS.map((stat) => ({ kind: "characteristic", stat }));
    default:
      return [{ kind: "characteristic", stat: token }];
  }
}

export function equipmentModifiers(character: Character) {
  const result: EngineModifier[] = [];
  function collect(
    text: string,
    enabled: number[] | undefined,
    id: string,
    label: string,
  ) {
    if (!enabled?.length) return;
    const active = new Set(enabled);
    for (const bonus of bonusesIn(text)) {
      if (!active.has(bonus.start)) continue;
      for (const target of targetsFor(bonus)) {
        const key =
          target.kind === "characteristic" ? target.stat : target.kind;
        result.push({
          id: `${id}:${bonus.start}:${key}`,
          target,
          amount: bonus.amount,
          source: "equipment",
          label,
          temporary: false,
          freeFromGm: false,
        });
      }
    }
  }
  collect(
    character.equipment.inventoryNotes,
    character.equipment.enabledBonuses,
    "backpack",
    "Plecak",
  );
  character.weapons.forEach((w, i) =>
    collect(w.notes, w.enabledBonuses, `weapon:${i}`, w.name || "Uzbrojenie"),
  );
  return result;
}

export function backpackTotal(
  character: Character,
  stat: Characteristic | "UM",
) {
  let total = 0;
  for (const { target, amount } of equipmentModifiers(character)) {
    if (
      (target.kind === "um" && stat === "UM") ||
      (target.kind === "characteristic" && target.stat === stat)
    )
      total += amount;
  }
  return total;
}

export function setBackpackBonus(
  character: Character,
  start: number,
  enabled: boolean,
  weaponIndex?: number,
): Character {
  const weapon =
    weaponIndex === undefined ? undefined : character.weapons[weaponIndex];
  if (weaponIndex !== undefined && !weapon) return character;
  const owner = weapon ?? character.equipment;
  const bonus = bonusesIn(
    weapon?.notes ?? character.equipment.inventoryNotes,
  ).find((b) => b.start === start);
  if (!bonus || !targetsFor(bonus).length) return character;
  const offsets = new Set(owner.enabledBonuses);
  if (enabled) offsets.add(start);
  else offsets.delete(start);
  const enabledBonuses = [...offsets];
  if (weapon)
    return {
      ...character,
      weapons: character.weapons.map((w, i) =>
        i === weaponIndex ? { ...w, enabledBonuses } : w,
      ),
    };
  return {
    ...character,
    equipment: { ...character.equipment, enabledBonuses },
  };
}

// Only keep untouched tokens. The caret distinguishes duplicate lines during paste/delete.
export function remapBonuses(
  old: string,
  notes: string,
  active?: number[],
  caret?: number,
) {
  if (!active?.length || old === notes) return active;
  const delta = notes.length - old.length;
  const limit = caret === undefined ? old.length : caret - Math.max(0, delta);
  let left = 0;
  while (left < limit && old[left] === notes[left]) left++;
  let right = old.length;
  while (
    right > left &&
    right + delta > Math.max(left, caret ?? 0) &&
    old[right - 1] === notes[right + delta - 1]
  )
    right--;
  const next = new Map(bonusesIn(notes).map((b) => [b.start, b]));
  return bonusesIn(old).flatMap((b) => {
    if (!active.includes(b.start) || (b.start < right && b.end > left))
      return [];
    const start = b.start >= right ? b.start + delta : b.start;
    const match = next.get(start);
    return match && match.token === b.token && match.amount === b.amount
      ? [start]
      : [];
  });
}

export function updateInventoryNotes(
  character: Character,
  notes: string,
  caret?: number,
): Character {
  const equipment = character.equipment;
  if (equipment.inventoryNotes === notes) return character;
  return {
    ...character,
    equipment: {
      ...equipment,
      inventoryNotes: notes,
      enabledBonuses: remapBonuses(
        equipment.inventoryNotes,
        notes,
        equipment.enabledBonuses,
        caret,
      ),
    },
  };
}
