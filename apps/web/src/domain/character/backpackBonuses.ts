/**
 * A switched-on note is an ordinary equipment modifier. Its source offset distinguishes
 * identical bonuses without changing the note text. Used by backpack edits and stat editors.
 */
import { EQUIPMENT_MODIFIER_SOURCE } from "@/domain/save/saveV2";
import { type BackpackToken, parseBackpackNotes } from "@/lib/backpackNotes";
import type { Character } from "@/types/character";
import { CHARACTERISTICS, type Characteristic } from "@/types/enums";
import type { EngineModifier } from "@/types/modifiers";

type Bonus = Extract<BackpackToken, { kind: "bonus" }>;
const prefix = "backpack:";
// Only token boundaries matter here. Resolve formula spans as in the read view so
// a bonus that becomes part of a formula cannot keep applying invisibly.
const formulaValues = Object.fromEntries(
  [...CHARACTERISTICS, "MBB", "MBS", "SM", "UM", "LVL"].map((key) => [key, 0]),
);
const bonusesIn = (text: string) =>
  parseBackpackNotes(text, formulaValues).filter((t) => t.kind === "bonus");

export function backpackModifier(bonus: Bonus): EngineModifier | null {
  const { token, amount, start } = bonus;
  if (
    !Number.isSafeInteger(amount) ||
    token === "SM" ||
    token === "MBB" ||
    token === "MBS" ||
    token === "LVL"
  )
    return null;
  return {
    id: prefix + start,
    amount,
    source: EQUIPMENT_MODIFIER_SOURCE,
    target:
      token === "UM" ? { kind: "um" } : { kind: "characteristic", stat: token },
    label: "Plecak",
    temporary: false,
    freeFromGm: false,
  };
}

export function backpackTotal(
  character: Character,
  stat: Characteristic | "UM",
) {
  return (character.modifiers ?? []).reduce((sum, m) => {
    if (!m.id.startsWith(prefix)) return sum;
    const matches =
      m.target.kind === "um"
        ? stat === "UM"
        : m.target.kind === "characteristic" && m.target.stat === stat;
    return matches ? sum + m.amount : sum;
  }, 0);
}

export function setBackpackBonus(
  character: Character,
  start: number,
  enabled: boolean,
): Character {
  const bonus = bonusesIn(character.equipment.inventoryNotes).find(
    (t) => t.start === start,
  );
  if (!bonus) return character;
  const modifier = backpackModifier(bonus);
  if (!modifier) return character;
  const modifiers = (character.modifiers ?? []).filter(
    (m) => m.id !== modifier.id,
  );
  if (enabled) modifiers.push(modifier);
  return { ...character, modifiers };
}

// Keep only intact tokens outside the edit. The caret disambiguates inserting or
// deleting one of two identical lines. A new or rewritten bonus always starts off.
export function updateInventoryNotes(
  character: Character,
  notes: string,
  caret?: number,
): Character {
  const old = character.equipment.inventoryNotes;
  if (old === notes) return character;
  const next = {
    ...character,
    equipment: { ...character.equipment, inventoryNotes: notes },
  };
  if (!character.modifiers?.some((m) => m.id.startsWith(prefix))) return next;
  const delta = notes.length - old.length;
  // After typing or pasting, the unchanged suffix starts at the new caret.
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

  const bonuses = new Map(bonusesIn(notes).map((t) => [t.start, t]));
  next.modifiers = character.modifiers.flatMap((m) => {
    if (!m.id.startsWith(prefix)) return [m];
    const start = Number(m.id.slice(prefix.length));
    const shifted = start >= right;
    const bonus = bonuses.get(shifted ? start + delta : start);
    if (!bonus || (!shifted && bonus.end > left)) return [];
    const current = backpackModifier(bonus);
    if (
      !current ||
      current.amount !== m.amount ||
      current.target.kind !== m.target.kind ||
      (current.target.kind === "characteristic" &&
        m.target.kind === "characteristic" &&
        current.target.stat !== m.target.stat)
    )
      return [];
    return [current];
  });
  return next;
}
