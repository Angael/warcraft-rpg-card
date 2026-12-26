/**
 * Why: packing for the road at once: everything the character owns as one checklist, ticked = in this mount's bags,
 * with both loads counted live. Ticking moves the item right away, so there is nothing to save.
 * Use in: InventoryTile and CompanionCard. A single item is moved from its row (GearMove).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import {
  characterLoad,
  characterMaxLoad,
} from "@/domain/character/combatSummary";
import { gearLoad } from "@/domain/character/gear";
import type { Bag } from "@/domain/companions/bags";
import { decimal } from "@/lib/decimal";
import { fuzzySearch } from "@/lib/fuzzy";
import { useCharacterStore } from "@/store/characterStore";
import { Checkbox, EmptyState, FactStrip, Readout, TextInput } from "@/ui";
import { Backpack, PawPrint, Search } from "lucide-react";
import { useState } from "react";
import s from "./PackDialog.module.css";
import { gearIcon } from "./gearTypes";

export function PackDialog({
  bag,
  onClose,
}: { bag: Bag; onClose: () => void }) {
  const character = useCharacterStore((state) => state.character);
  const moveGear = useCharacterStore((state) => state.moveGear);
  const [query, setQuery] = useState("");
  const { companionId, capacity } = bag;
  const within = character.gear.filter(
    ({ carriedBy }) => !carriedBy || carriedBy === companionId,
  );
  const found = query.trim()
    ? new Set(fuzzySearch(within, query, (item) => [item.name, item.notes]))
    : null;
  const shown = found ? within.filter((item) => found.has(item)) : within;
  const load = characterLoad(character);
  const limit = characterMaxLoad(character);

  return (
    <ResponsiveDialog opened onClose={onClose} title={`Juki: ${bag.name}`}>
      <div className={s.top}>
        <FactStrip>
          <Readout
            label="Przy sobie"
            icon={<Backpack size={14} />}
            value={decimal(load)}
            amount={load}
            max={limit}
            maxLabel={`${limit} j`}
            tone={load > limit ? "danger" : undefined}
          />
          <Readout
            label="W jukach"
            icon={<PawPrint size={14} />}
            value={decimal(bag.load)}
            amount={bag.load}
            max={capacity ?? undefined}
            maxLabel={`${capacity} j`}
            tone={bag.over ? "danger" : undefined}
          />
        </FactStrip>
        <TextInput
          size="sm"
          className={s.search}
          aria-label="Szukaj przedmiotu"
          placeholder="Szukaj"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          leftSection={<Search size={14} />}
        />
      </div>
      {shown.length ? (
        <ul className={s.list}>
          {shown.map((item) => {
            const Icon = gearIcon(item);
            const weight = gearLoad([item]);
            return (
              <li key={item.id}>
                <Checkbox
                  className={s.item}
                  checked={item.carriedBy === companionId}
                  onChange={(event) =>
                    moveGear(
                      [item.id],
                      event.currentTarget.checked ? companionId : null,
                    )
                  }
                  label={
                    <span className={s.line}>
                      <Icon size={16} aria-hidden />
                      <span className={s.name}>
                        {item.name.trim() || "Przedmiot bez nazwy"}
                        {item.count === 1 ? null : ` ×${item.count}`}
                      </span>
                      <small>{weight ? `${decimal(weight)} j` : "–"}</small>
                    </span>
                  }
                />
              </li>
            );
          })}
        </ul>
      ) : (
        <EmptyState size="sm">
          {found ? "Nic nie pasuje." : "Nie masz nic do spakowania."}
        </EmptyState>
      )}
    </ResponsiveDialog>
  );
}
