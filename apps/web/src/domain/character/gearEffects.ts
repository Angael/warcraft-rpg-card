/**
 * Why: turns the bonuses the player switched on in item descriptions into engine modifiers. Only the choice is
 * saved (`GearItem.enabledBonuses`); amounts are read from the text every time.
 * Use in: engine/inputs.ts, and the gear mutations that keep the switches in place while the text is edited.
 * Keep out: reading the text (lib/backpackNotes.ts, lib/equipmentExpressions.ts) and UI.
 */
import { isOnCharacter } from "@/domain/character/gear";
import { type EngineInputs, baseInputs } from "@/domain/engine/baseInputs";
import { derive } from "@/domain/engine/derive";
import { type BackpackToken, parseBackpackNotes } from "@/lib/backpackNotes";
import { expression } from "@/lib/equipmentExpressions";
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
  amounts,
  formula,
}: Bonus): EngineModifier["target"][] {
  if (
    !formula &&
    (!Number.isFinite(amount) || Math.abs(amount) > Number.MAX_SAFE_INTEGER)
  )
    return [];
  if (amounts)
    return [{ kind: "movement" }, { kind: "charge" }, { kind: "run" }];
  switch (token) {
    case "SM":
    case "MBB":
    case "MBS":
    case "LVL":
      return [];
    case "UM":
      return [{ kind: "um" }];
    case "health":
    case "energy":
    case "stamina":
    case "destinyPoints":
      return [{ kind: "resourceMax", resource: token }];
    case "criticalChance":
    case "armor":
    case "speed":
    case "movement":
    case "charge":
    case "run":
    case "resistance":
      return [{ kind: token }];
    case "all":
      return CHARACTERISTICS.map((stat) => ({ kind: "characteristic", stat }));
    default:
      return token.startsWith("skill:")
        ? [{ kind: "skill", skillKey: token, aspect: "chance" }]
        : [{ kind: "characteristic", stat: token as Characteristic }];
  }
}

/** Bonuses a player can switch on: the ones that change a value on the sheet. */
export const switchableBonuses = (notes: string) =>
  bonusesIn(notes).filter((bonus) => targetsFor(bonus).length > 0);

export const gearModifierId = (itemId: string, start: number) =>
  `gear:${itemId}:${start}:`;

export function equipmentModifiers(
  character: Character,
  inputs?: EngineInputs,
) {
  const result: EngineModifier[] = [];
  const pending: {
    modifier: EngineModifier;
    calc: NonNullable<ReturnType<typeof expression>>;
  }[] = [];
  for (const item of character.gear) {
    if (!item.enabledBonuses?.length || !isOnCharacter(item)) continue;
    const active = new Set(item.enabledBonuses);
    for (const bonus of bonusesIn(item.notes)) {
      if (!active.has(bonus.start)) continue;
      const calc = bonus.formula ? expression(bonus.formula) : null;
      targetsFor(bonus).forEach((target, index) => {
        const modifier: EngineModifier = {
          id:
            gearModifierId(item.id, bonus.start) +
            (target.kind === "characteristic" ? target.stat : target.kind),
          target,
          amount: bonus.amounts?.[index] ?? bonus.amount,
          source: "equipment",
          label: item.name.trim() || "Przedmiot bez nazwy",
          temporary: false,
          freeFromGm: false,
        };
        if (calc) pending.push({ modifier, calc });
        else result.push(modifier);
      });
    }
  }
  if (!pending.length) return result;
  // Only nine possible characteristic dependencies. Collapse cycles by reading each
  // member from the common pre-cycle snapshot, including all external dependencies.
  const base = inputs ?? baseInputs(character);
  const initial = derive({
    ...base,
    modifiers: [...base.modifiers, ...result],
  }).characteristics;
  const deps = new Map(
    CHARACTERISTICS.map((k) => [k, new Set<Characteristic>()]),
  );
  for (const {
    modifier: { target },
    calc,
  } of pending)
    if (target.kind === "characteristic")
      for (const ref of calc.refs) deps.get(target.stat)?.add(ref);
  for (const via of CHARACTERISTICS)
    for (const refs of deps.values())
      if (refs.has(via)) for (const ref of deps.get(via) ?? []) refs.add(ref);
  const values = Object.fromEntries(
    CHARACTERISTICS.map((k) => [k, initial[k].total]),
  ) as Record<Characteristic, number>;
  function apply({ modifier, calc }: (typeof pending)[number]) {
    const n = calc.evaluate(values);
    if (!Number.isFinite(n) || Math.abs(n) > Number.MAX_SAFE_INTEGER) return;
    modifier.amount = ["armor", "resistance"].includes(modifier.target.kind)
      ? n
      : Math.trunc(n);
    result.push(modifier);
  }
  const done = new Set<Characteristic>();
  function resolve(stat: Characteristic) {
    if (done.has(stat)) return;
    const group = CHARACTERISTICS.filter(
      (k) => k === stat || (deps.get(stat)?.has(k) && deps.get(k)?.has(stat)),
    );
    for (const k of group) done.add(k);
    for (const ref of deps.get(stat) ?? []) resolve(ref);
    const batch = pending.filter(
      ({ modifier: { target } }) =>
        target.kind === "characteristic" && group.includes(target.stat),
    );
    const start = result.length;
    for (const effect of batch) apply(effect);
    for (const { target, amount } of result.slice(start))
      if (target.kind === "characteristic") values[target.stat] += amount;
  }
  for (const stat of CHARACTERISTICS) resolve(stat);
  for (const effect of pending)
    if (effect.modifier.target.kind !== "characteristic") apply(effect);
  return result;
}

// A user may backspace the last digit before typing its replacement. Treat the
// empty slot as zero for matching only. It never contributes to the sheet.
function editableBonuses(text: string) {
  const tokens = bonusesIn(text);
  for (const m of text.matchAll(/(?<![\p{L}\d])([+−-])([ \t]+)([\p{L}]+)/gu)) {
    const at = m.index;
    if (tokens.some((t) => t.start === at)) continue;
    const sample = bonusesIn(`${m[1]}0${m[2]}${m[3]}`)[0];
    if (sample?.start === 0 && sample.end === m[0].length + 1)
      tokens.push({ ...sample, start: at, end: at + m[0].length });
  }
  return tokens;
}

// Preserve numeric edits only when the target is unchanged. The caret distinguishes duplicate lines during paste/delete.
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
  const next = new Map(editableBonuses(notes).map((b) => [b.start, b]));
  return editableBonuses(old).flatMap((b) => {
    if (!active.includes(b.start)) return [];
    const touched = b.start < right && b.end > left;
    if (touched && (left < b.start || right > b.end)) return [];
    const start = b.start >= right ? b.start + delta : b.start;
    const match = next.get(start);
    return match &&
      match.token === b.token &&
      !!match.amounts === !!b.amounts &&
      (!touched || match.end === b.end + delta)
      ? [start]
      : [];
  });
}
