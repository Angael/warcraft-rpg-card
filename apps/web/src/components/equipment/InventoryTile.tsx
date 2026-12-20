/**
 * Why: everything the character owns in one list: weapons, armour, amulets, potions, rope. Sections follow the type
 * of the item. Battle and the load bar read the same items.
 * Use in: EquipmentTab, BattleTab.
 */
import { AlchemyInventoryList } from "@/components/alchemy/AlchemyInventoryList";
import { useFormulaValues } from "@/components/shared/FormulaText";
import { wornArmorValue } from "@/domain/character/gear";
import { fuzzySearch } from "@/lib/fuzzy";
import { useCharacterStore } from "@/store/characterStore";
import { EmptyState, IconButton, Stack, TextInput, UiTile } from "@/ui";
import { Backpack, Search, X } from "lucide-react";
import { useRef, useState } from "react";
import { GearAdd } from "./GearAdd";
import { GearRow } from "./GearRow";
import s from "./InventoryTile.module.css";
import { GEAR_SECTIONS, GEAR_TYPE_INFO } from "./gearTypes";

export function InventoryTile() {
  const gear = useCharacterStore((state) => state.character.gear);
  const values = useFormulaValues();
  const [query, setQuery] = useState("");
  const [addedId, setAddedId] = useState<string | null>(null);
  const search = useRef<HTMLInputElement>(null);

  const found = query.trim()
    ? new Set(
        fuzzySearch(gear, query, (item) => [
          item.name,
          item.notes,
          GEAR_TYPE_INFO[item.type].label,
        ]),
      )
    : null;
  const sections = GEAR_SECTIONS.map(({ label, types }) => ({
    label,
    items: gear.filter(
      (item) => types.includes(item.type) && (!found || found.has(item)),
    ),
  })).filter(({ items }) => items.length > 0);

  return (
    <UiTile
      title="Plecak"
      titleIcon={<Backpack size={18} />}
      collapsible={false}
      rightSection={
        <TextInput
          ref={search}
          className={s.search}
          size="sm"
          aria-label="Szukaj w plecaku"
          placeholder="Szukaj"
          autoComplete="off"
          value={query}
          onClick={(event) => event.currentTarget.select()}
          onChange={(event) => setQuery(event.currentTarget.value)}
          leftSection={<Search size={14} />}
          rightSection={
            query ? (
              <IconButton
                size="sm"
                tooltip="Wyczyść wyszukiwanie"
                onClick={() => {
                  setQuery("");
                  search.current?.focus();
                }}
              >
                <X size={14} />
              </IconButton>
            ) : null
          }
        />
      }
    >
      <Stack gap="md">
        <GearAdd
          onAdded={(id) => {
            setQuery("");
            setAddedId(id);
          }}
        />
        {sections.map(({ label, items }) => {
          const armor = items.reduce((sum, i) => sum + wornArmorValue(i), 0);
          return (
            <section key={label} aria-label={label}>
              <h3 className={s.heading}>
                {label}
                {armor > 0 ? <small>razem {armor}</small> : null}
              </h3>
              <ul className={s.list}>
                {items.map((item) => (
                  <GearRow
                    key={item.id}
                    item={item}
                    values={values}
                    isNew={item.id === addedId}
                  />
                ))}
              </ul>
            </section>
          );
        })}
        {sections.length === 0 ? (
          <EmptyState size="sm">
            {found ? "Nic nie pasuje." : "Plecak jest pusty."}
          </EmptyState>
        ) : null}
        <AlchemyInventoryList query={query} />
      </Stack>
    </UiTile>
  );
}
