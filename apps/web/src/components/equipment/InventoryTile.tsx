/**
 * Why: everything the character owns in one list: weapons, armour, amulets, potions, rope, and below it what their
 * mounts carry. Sections follow the type
 * of the item; where there is room, weapons and armour stand on the left and the rest on the right. Battle and the
 * load bar read the same items.
 * Use in: EquipmentTab, BattleTab.
 */
import { useBags } from "@/components/companions/useCompanions";
import { useFormulaValues } from "@/components/shared/FormulaText";
import { isOnCharacter, wornArmorValue } from "@/domain/character/gear";
import { grantedPathOptionIds } from "@/domain/engine/progression";
import { fuzzySearch } from "@/lib/fuzzy";
import { useCharacterStore } from "@/store/characterStore";
import type { GearItem } from "@/types/schemas";
import { Button, EmptyState, IconButton, Stack, TextInput, UiTile } from "@/ui";
import { GEAR_REWARDS } from "@wrpg/handbook";
import { Backpack, ListChecks, Search, X } from "lucide-react";
import { useRef, useState } from "react";
import { AlchemyRow } from "./AlchemyRow";
import { BagLoad } from "./BagLoad";
import { GearAdd } from "./GearAdd";
import { GearRow } from "./GearRow";
import { InventorySection } from "./InventorySection";
import s from "./InventoryTile.module.css";
import { PackDialog } from "./PackDialog";
import {
  COMBAT_SECTIONS,
  GEAR_TYPE_INFO,
  type GearSection,
  OTHER_SECTIONS,
} from "./gearTypes";

export function InventoryTile() {
  const character = useCharacterStore((state) => state.character);
  const { gear } = character;
  const owned = new Set([
    ...grantedPathOptionIds(character),
    ...character.abilities.abilities.map((a) => a.abilityId),
  ]);
  const rewards = GEAR_REWARDS.filter(
    (id) => owned.has(id) && !gear.some((item) => item.rewardId === id),
  );
  const values = useFormulaValues();
  const [query, setQuery] = useState("");
  // A plant or potion taken down to 0 stays until the tab is left, so a slip can be undone.
  const [usedUp] = useState(
    () =>
      new Set(
        gear.flatMap(({ id, alchemyId, count }) =>
          alchemyId && count === 0 ? [id] : [],
        ),
      ),
  );
  const bags = useBags();
  const [packedId, setPackedId] = useState<string | null>(null);
  const packed = bags.find((bag) => bag.companionId === packedId);
  const [addedId, setAddedId] = useState<string | null>(null);
  const search = useRef<HTMLInputElement>(null);

  const found = query.trim()
    ? new Set(
        fuzzySearch(gear, query, (item) => [
          item.name,
          item.notes,
          item.alchemyId ? "Alchemia" : GEAR_TYPE_INFO[item.type].label,
        ]),
      )
    : null;
  const shown = gear.filter(
    (item) =>
      (!found || found.has(item)) && (item.count > 0 || !usedUp.has(item.id)),
  );
  const carried = shown.filter(isOnCharacter);
  const alchemy = carried
    .filter((item) => item.alchemyId)
    .sort((a, b) => a.name.localeCompare(b.name, "pl"));

  const renderItem = (item: GearItem) =>
    item.alchemyId ? (
      <AlchemyRow
        key={item.id}
        item={item}
        values={values}
        isNew={item.id === addedId}
        bags={bags}
      />
    ) : (
      <GearRow
        key={item.id}
        item={item}
        rewards={rewards}
        values={values}
        isNew={item.id === addedId}
        bags={bags}
      />
    );
  const shownBags = bags.flatMap((bag) => {
    const items = bag.items.filter((item) => shown.includes(item));
    return items.length || !found ? [{ bag, items }] : [];
  });

  const renderSections = (sections: readonly GearSection[]) =>
    sections.flatMap(({ label, types }) => {
      const items = types.flatMap((type) =>
        carried.filter((item) => item.type === type && !item.alchemyId),
      );
      if (items.length === 0) return [];
      const armor = items.reduce((sum, item) => sum + wornArmorValue(item), 0);
      return [
        <InventorySection
          key={label}
          label={label}
          note={armor > 0 ? `razem ${armor}` : undefined}
        >
          {items.map(renderItem)}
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
        {carried.length === 0 && !(found && shownBags.length) ? (
          <EmptyState size="sm">
            {found ? "Nic nie pasuje." : "Plecak jest pusty."}
          </EmptyState>
        ) : null}
        <div className={s.columns}>
          {combat.length > 0 ? <Stack gap="md">{combat}</Stack> : null}
          {other.length > 0 || alchemy.length > 0 ? (
            <Stack gap="md">
              {other}
              {alchemy.length > 0 ? (
                <InventorySection label="Alchemia">
                  {alchemy.map(renderItem)}
                </InventorySection>
              ) : null}
            </Stack>
          ) : null}
        </div>
        {shownBags.length > 0 ? (
          <div className={s.columns}>
            {shownBags.map(({ bag, items }) => (
              <InventorySection
                key={bag.companionId}
                label={`Juki: ${bag.name}`}
                note={
                  <>
                    <BagLoad bag={bag} />
                    {bag.along ? null : " · nie ma go przy tobie"}
                  </>
                }
                action={
                  bag.along ? (
                    <Button
                      size="compact-sm"
                      variant="light"
                      leftSection={<ListChecks size={14} />}
                      aria-label={`Spakuj juki: ${bag.name}`}
                      onClick={() => setPackedId(bag.companionId)}
                    >
                      Spakuj
                    </Button>
                  ) : undefined
                }
              >
                {items.length ? (
                  items.map(renderItem)
                ) : (
                  <li className={s.emptyBag}>
                    Puste. Rzeczy w jukach nie ważą i nie dają premii.
                  </li>
                )}
              </InventorySection>
            ))}
          </div>
        ) : null}
      </Stack>
      {packed ? (
        <PackDialog bag={packed} onClose={() => setPackedId(null)} />
      ) : null}
    </UiTile>
  );
}
