import { AbilitiesToolbar } from "@/components/abilities/AbilitiesToolbar";
import { AbilityEditorModal } from "@/components/abilities/AbilityEditorModal";
import {
  AbilityList,
  type AbilityListGroup,
} from "@/components/abilities/AbilityList";
import { EmptyAbilitiesState } from "@/components/abilities/EmptyAbilitiesState";
import {
  getNonStandardAbilityParts,
  isModifiedOrCustomAbility,
} from "@/domain/abilities/editor";
import {
  type ResolvedAbility,
  type SourceCategory,
  resolveAbility,
} from "@/lib/abilityCatalog";
import { useCharacterStore } from "@/store/characterStore";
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
  school: "Szkoła",
  talent: "Talent klasowy",
  custom: "Własne",
};

export const AbilitiesTable = memo(function AbilitiesTable() {
  const abilities = useCharacterStore(
    (state) => state.character.abilities.abilities,
  );

  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const resolvedAbilities = useMemo<ResolvedAbility[]>(
    () => abilities.map((ability) => resolveAbility(ability)),
    [abilities],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return resolvedAbilities
      .map((ability, index) => ({ ability, index }))
      .filter(({ ability }) => {
        if (!needle) return true;
        return (
          ability.name.toLowerCase().includes(needle) ||
          ability.description.toLowerCase().includes(needle)
        );
      })
      .sort((a, b) => {
        if (a.ability.isPassive !== b.ability.isPassive) {
          return a.ability.isPassive ? -1 : 1;
        }
        if (a.ability.puCost !== b.ability.puCost) {
          return a.ability.puCost - b.ability.puCost;
        }
        return a.ability.name.localeCompare(b.ability.name, "pl", {
          sensitivity: "base",
        });
      });
  }, [resolvedAbilities, query]);

  const groupedAbilities = useMemo<AbilityListGroup[]>(() => {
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
      items: group.items.map(({ ability: resolvedAbility, index }) => {
        const storedAbility = abilities[index];
        const isModifiedOrCustom = storedAbility
          ? isModifiedOrCustomAbility(storedAbility)
          : false;
        const nonStandardParts = storedAbility
          ? getNonStandardAbilityParts(storedAbility)
          : [];
        const customTooltipLabel =
          nonStandardParts.length > 0
            ? `Zdolność niestandardowa (${nonStandardParts.join(", ")})`
            : "Zdolność niestandardowa";

        return {
          key: `${resolvedAbility.abilityId ?? "custom"}-${index}`,
          index,
          ability: resolvedAbility,
          isModifiedOrCustom,
          customTooltipLabel,
        };
      }),
    }));
  }, [filtered, abilities]);

  const openCreateModal = () => {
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
        onOpenCreate={openCreateModal}
      />

      <AbilityList
        groups={groupedAbilities}
        mode="manage"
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
