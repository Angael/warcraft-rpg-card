/**
 * Why: brewed potions and gathered plants in the inventory. They look like the other items, but their names and
 * weights come from the handbook, so only the quantity changes, with − and +.
 * Use in: InventoryTile.
 */
import { InventorySection } from "@/components/equipment/InventorySection";
import {
  ALCHEMY_INGREDIENTS_BY_ID,
  ALCHEMY_RECIPES_BY_ID,
} from "@/domain/alchemy/handbookAlchemy";
import { getIngredientWeight, getPotionWeight } from "@/lib/alchemy/engine";
import { fuzzySearch } from "@/lib/fuzzy";
import { useCharacterStore } from "@/store/characterStore";
import { NumberStepper } from "@/ui";
import { FlaskRound, Leaf } from "lucide-react";
import { useState } from "react";
import s from "./AlchemyInventoryList.module.css";

interface AlchemyEntry {
  key: string;
  kind: "potion" | "ingredient";
  name: string;
  imageSrc?: string;
  count: number;
  weight: number;
  setCount: (count: number) => void;
}

/** Carried alchemy, by name. An entry taken down to 0 stays until the tab is left, so a slip can be undone. */
export function useAlchemyInventory(query: string): AlchemyEntry[] {
  const potions = useCharacterStore(
    (state) => state.character.alchemy.brewedPotionStockByRecipeId,
  );
  const ingredients = useCharacterStore(
    (state) => state.character.alchemy.ingredientStockById,
  );
  const setPotion = useCharacterStore(
    (state) => state.setAlchemyBrewedPotionStock,
  );
  const setIngredient = useCharacterStore(
    (state) => state.setAlchemyIngredientStock,
  );
  const [emptied, setEmptied] = useState<readonly string[]>([]);

  const read = (
    kind: AlchemyEntry["kind"],
    stock: Record<string, number>,
    known: Record<string, { name: string; imageSrc?: string } | undefined>,
    weightOf: (id: string) => number,
    save: (id: string, count: number) => void,
  ) =>
    Object.keys(known).flatMap((id): AlchemyEntry[] => {
      const definition = known[id];
      const count = stock[id] ?? 0;
      const key = `${kind}:${id}`;
      if (!definition || (count <= 0 && !emptied.includes(key))) return [];
      return [
        {
          key,
          kind,
          name: definition.name,
          imageSrc: definition.imageSrc,
          count,
          weight: weightOf(id),
          setCount: (next) => {
            if (next <= 0) setEmptied((keys) => [...new Set([...keys, key])]);
            save(id, next);
          },
        },
      ];
    });

  const entries = [
    ...read(
      "potion",
      potions,
      ALCHEMY_RECIPES_BY_ID,
      getPotionWeight,
      setPotion,
    ),
    ...read(
      "ingredient",
      ingredients,
      ALCHEMY_INGREDIENTS_BY_ID,
      getIngredientWeight,
      setIngredient,
    ),
  ].sort((a, b) => a.name.localeCompare(b.name, "pl"));
  return query.trim()
    ? fuzzySearch(entries, query, (entry) => [entry.name])
    : entries;
}

function AlchemyIcon({ kind, imageSrc }: AlchemyEntry) {
  const [missing, setMissing] = useState(false);
  const Fallback = kind === "potion" ? FlaskRound : Leaf;
  return (
    <span className={s.icon}>
      {imageSrc && !missing ? (
        <img src={imageSrc} alt="" onError={() => setMissing(true)} />
      ) : (
        <Fallback size={17} aria-hidden />
      )}
    </span>
  );
}

export function AlchemyInventoryList({
  entries,
}: { entries: readonly AlchemyEntry[] }) {
  if (entries.length === 0) return null;
  return (
    <InventorySection label="Alchemia">
      {entries.map((entry) => (
        <li
          key={entry.key}
          className={s.row}
          data-empty={entry.count === 0 || undefined}
        >
          <AlchemyIcon {...entry} />
          <span className={s.name}>{entry.name}</span>
          <span className={s.weight}>{entry.weight} j</span>
          <NumberStepper
            label={`Ilość: ${entry.name}`}
            min={0}
            value={entry.count}
            onChange={entry.setCount}
          />
        </li>
      ))}
    </InventorySection>
  );
}
