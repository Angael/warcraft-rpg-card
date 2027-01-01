/**
 * Why: the ability manager of the sheet: search, the list, and the editor that buys, removes and writes abilities. By default one packed
 * list, active abilities first and passive last; "Grupuj zdolności" splits it by source (book, race, path…).
 * Use in: AbilitiesTab.
 */
import { AbilitiesToolbar } from "@/components/abilities/AbilitiesToolbar";
import { AbilityEditorModal } from "@/components/abilities/AbilityEditorModal";
import {
  AbilityList,
  type AbilityListGroup,
} from "@/components/abilities/AbilityList";
import { EmptyAbilitiesState } from "@/components/abilities/EmptyAbilitiesState";
import { buildAbilityItems } from "@/components/abilities/abilityItems";
import {
  readGroupByCircle,
  saveGroupByCircle,
} from "@/components/abilities/groupByCirclePreference";
import { pickedItems } from "@/components/abilities/pickedItems";
import type { SourceCategory } from "@/domain/abilities/handbookAbilities";
import { fuzzySearch } from "@/lib/fuzzy";
import { useCharacterStore } from "@/store/characterStore";
import {
  useDerivedCharacter,
  useLastingCharacter,
} from "@/store/useDerivedCharacter";
import { Stack, Text } from "@/ui";
import { memo, useMemo, useState } from "react";

const SOURCE_CATEGORY_ORDER: SourceCategory[] = [
  "race",
  "origin",
  "path",
  "school",
  "talent",
  "custom",
];

const SOURCE_CATEGORY_LABELS: Record<SourceCategory, string> = {
  race: "Rasa",
  origin: "Pochodzenie",
  path: "Ścieżka",
  school: "Księga",
  talent: "Talent klasowy",
  custom: "Własne",
};

export const AbilitiesTable = memo(function AbilitiesTable() {
  const character = useCharacterStore((state) => state.character);
  const { abilities } = character.abilities;

  const [query, setQuery] = useState("");
  const [groupByCircle, setGroupByCircle] = useState(readGroupByCircle);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Rows join the save with the engine (#35): names, mechanics and notes come
  // from the handbook; abilities it grants but the save lacks show read-only.
  const derived = useDerivedCharacter();
  const lasting = useLastingCharacter();
  const items = useMemo(() => {
    const own = buildAbilityItems(abilities, derived, lasting);
    return [...own, ...pickedItems(character, own)];
  }, [character, abilities, derived, lasting]);

  const filtered = useMemo(() => {
    return fuzzySearch(
      items,
      query,
      ({ ability }) => [ability.name, ability.description],
      { keepOrder: true },
    ).sort((a, b) => {
      if (a.ability.isPassive !== b.ability.isPassive) {
        return a.ability.isPassive === groupByCircle ? -1 : 1;
      }
      if (a.ability.puCost !== b.ability.puCost) {
        return a.ability.puCost - b.ability.puCost;
      }
      return a.ability.name.localeCompare(b.ability.name, "pl", {
        sensitivity: "base",
      });
    });
  }, [items, query, groupByCircle]);

  const groupedAbilities = useMemo<AbilityListGroup[]>(() => {
    if (!groupByCircle) return [{ key: "all", items: filtered }];
    const groups = new Map<
      string,
      { category: SourceCategory; label: string; items: typeof filtered }
    >();
    for (const item of filtered) {
      const { sourceCategory, source } = item.ability;
      const label = source || SOURCE_CATEGORY_LABELS[sourceCategory];
      const key = `${sourceCategory}::${label}`;
      if (!groups.has(key))
        groups.set(key, { category: sourceCategory, label, items: [] });
      groups.get(key)!.items.push(item);
    }
    return SOURCE_CATEGORY_ORDER.flatMap((cat) =>
      [...groups.values()]
        .filter((g) => g.category === cat)
        .sort((a, b) => a.label.localeCompare(b.label, "pl")),
    ).map((group) => ({
      key: `${group.category}::${group.label}`,
      label: group.label,
      items: group.items,
    }));
  }, [filtered, groupByCircle]);

  const changeGroupByCircle = (value: boolean) => {
    setGroupByCircle(value);
    saveGroupByCircle(value);
  };

  const openEditor = () => {
    setEditingIndex(null);
    setModalOpen(true);
  };

  const openEditModal = (index: number) => {
    setEditingIndex(index);
    setModalOpen(true);
  };

  return (
    <Stack gap="md">
      <AbilitiesToolbar
        query={query}
        onQueryChange={setQuery}
        groupByCircle={groupByCircle}
        onGroupByCircleChange={changeGroupByCircle}
        onOpenEditor={openEditor}
      />

      <AbilityList
        groups={groupedAbilities}
        mode="manage"
        packed={!groupByCircle}
        onEdit={openEditModal}
      />

      {abilities.length === 0 ? (
        <EmptyAbilitiesState />
      ) : filtered.length === 0 ? (
        <Text
          size="sm"
          color="muted"
          align="center"
          style={{ paddingBlock: "var(--sp-md)" }}
        >
          Brak zdolności pasujących do filtrów.
        </Text>
      ) : null}

      <AbilityEditorModal
        opened={modalOpen}
        editingIndex={editingIndex}
        onClose={() => setModalOpen(false)}
      />
    </Stack>
  );
});
