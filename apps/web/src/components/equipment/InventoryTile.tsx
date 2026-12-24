/**
 * Why: everything the character owns in one list: weapons, armour, amulets, potions, rope. Sections follow the type
 * of the item; where there is room, weapons and armour stand on the left and the rest on the right. Battle and the
 * load bar read the same items.
 * Use in: EquipmentTab, BattleTab.
 */
import {
  AlchemyInventoryList,
  useAlchemyInventory,
} from "@/components/alchemy/AlchemyInventoryList";
import { useFormulaValues } from "@/components/shared/FormulaText";
import { wornArmorValue } from "@/domain/character/gear";
import { fuzzySearch } from "@/lib/fuzzy";
import { useCharacterStore } from "@/store/characterStore";
import { EmptyState, IconButton, Stack, TextInput, UiTile } from "@/ui";
import { Backpack, Search, X } from "lucide-react";
import { useRef, useState } from "react";
import { GearAdd } from "./GearAdd";
import { GearRow } from "./GearRow";
import { InventorySection } from "./InventorySection";
import s from "./InventoryTile.module.css";
import {
  COMBAT_SECTIONS,
  GEAR_TYPE_INFO,
  type GearSection,
  OTHER_SECTIONS,
} from "./gearTypes";

export function InventoryTile() {
  const gear = useCharacterStore((state) => state.character.gear);
  const values = useFormulaValues();
  const [query, setQuery] = useState("");
  const alchemy = useAlchemyInventory(query);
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
  const shown = found ? gear.filter((item) => found.has(item)) : gear;

  const renderSections = (sections: readonly GearSection[]) =>
    sections.flatMap(({ label, types }) => {
      const items = types.flatMap((type) =>
        shown.filter((item) => item.type === type),
      );
      if (items.length === 0) return [];
      const armor = items.reduce((sum, item) => sum + wornArmorValue(item), 0);
      return [
        <InventorySection
          key={label}
          label={label}
          note={armor > 0 ? `razem ${armor}` : undefined}
        >
          {items.map((item) => (
            <GearRow
              key={item.id}
              item={item}
              values={values}
              isNew={item.id === addedId}
            />
          ))}
        </InventorySection>,
      ];
    });
  const combat = renderSections(COMBAT_SECTIONS);
  const other = renderSections(OTHER_SECTIONS);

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
      <Stack gap="md" className={s.body}>
        <GearAdd
          onAdded={(id) => {
            setQuery("");
            setAddedId(id);
          }}
        />
        {shown.length + alchemy.length === 0 ? (
          <EmptyState size="sm">
            {found ? "Nic nie pasuje." : "Plecak jest pusty."}
          </EmptyState>
        ) : null}
        <div className={s.columns}>
          {combat.length > 0 ? <Stack gap="md">{combat}</Stack> : null}
          {other.length > 0 || alchemy.length > 0 ? (
            <Stack gap="md">
              {other}
              <AlchemyInventoryList entries={alchemy} />
            </Stack>
          ) : null}
        </div>
      </Stack>
    </UiTile>
  );
}
