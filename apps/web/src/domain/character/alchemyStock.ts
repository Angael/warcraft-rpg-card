/**
 * Why: how many plants and potions the character has, counted from the inventory. One kind may lie in several rows,
 * because a batch with the player's note ("od Zhaary") stays apart. Only what is on the character can be used.
 * Use in: the alchemy tab, brewing, adding to the inventory and the save migration.
 * Keep out: names and weights (domain/alchemy/alchemyItems.ts).
 */
import type { GearItem } from "@/types/schemas";
import { createGear, isOnCharacter } from "./gear";

const sum = (items: readonly GearItem[]) =>
  items.reduce((total, { count }) => total + count, 0);

/** Pieces on the character, and in the bags of their mounts. */
export const alchemyStock = (gear: readonly GearItem[], alchemyId: string) => {
  const rows = gear.filter((item) => item.alchemyId === alchemyId);
  const carried = sum(rows.filter(isOnCharacter));
  return { carried, packed: sum(rows) - carried };
};

/** On the character or in the bags of their mounts. */
export const isOwned = (gear: readonly GearItem[], alchemyId: string) =>
  gear.some((item) => item.alchemyId === alchemyId && item.count > 0);

/** Puts pieces in the row with the same note, or in a new one. `rowId` says which. */
export function addAlchemy(
  gear: readonly GearItem[],
  added: Pick<GearItem, "count" | "notes" | "carriedBy"> & {
    alchemyId: string;
    id?: string;
  },
): { gear: GearItem[]; rowId: string } {
  const row = gear.find(
    (item) =>
      item.alchemyId === added.alchemyId &&
      item.carriedBy === added.carriedBy &&
      item.notes.trim() === added.notes.trim(),
  );
  if (row)
    return {
      gear: gear.map((item) =>
        item === row ? { ...item, count: item.count + added.count } : item,
      ),
      rowId: row.id,
    };
  const item = createGear({ ...added, name: "" });
  return { gear: [...gear, item], rowId: item.id };
}

/** Uses pieces up: first those without a note. An emptied row goes away. */
export function takeAlchemy(
  gear: readonly GearItem[],
  alchemyId: string,
  count: number,
): GearItem[] {
  let left = count;
  const after = new Map<GearItem, number>();
  const rows = gear
    .filter((item) => item.alchemyId === alchemyId && isOnCharacter(item))
    .sort((a, b) => Number(!!a.notes.trim()) - Number(!!b.notes.trim()));
  for (const row of rows) {
    const taken = Math.min(left, row.count);
    left -= taken;
    if (taken > 0) after.set(row, row.count - taken);
  }
  return gear.flatMap((item) => {
    const rest = after.get(item);
    if (rest === undefined) return [item];
    return rest > 0 ? [{ ...item, count: rest }] : [];
  });
}
