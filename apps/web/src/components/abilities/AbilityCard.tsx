import { AbilityNote } from "@/components/abilities/AbilityNote";
import { ShortcutAwareText } from "@/components/shared/ShortcutAwareText";
import type { ResolvedAbility } from "@/lib/abilityCatalog";
import { useCharacterStore } from "@/store/characterStore";
import { Group, Stack, Text, UiTile } from "@/ui";
import { BetterTooltip } from "@/ui/legacy/BetterTooltip";
import { ActionIcon, Badge } from "@mantine/core";
import { Edit3, Pencil, Trash2 } from "lucide-react";
import { startTransition, useCallback } from "react";

interface AbilityCardProps {
  abilityIndex: number;
  ability: ResolvedAbility;
  isModifiedOrCustom?: boolean;
  customTooltipLabel?: string;
  onEdit?: (index: number) => void;
  variant?: "default" | "battle";
  readOnly?: boolean;
}

export function AbilityCard({
  abilityIndex,
  ability,
  isModifiedOrCustom = false,
  customTooltipLabel = "Zdolność niestandardowa",
  onEdit,
  variant = "default",
  readOnly = false,
}: AbilityCardProps) {
  const updateAbility = useCharacterStore((state) => state.updateAbility);
  const removeAbility = useCharacterStore((state) => state.removeAbility);
  const showActions = !readOnly;
  const isBattleVariant = variant === "battle";
  const handleEdit = useCallback(() => {
    onEdit?.(abilityIndex);
  }, [abilityIndex, onEdit]);
  const handleDelete = useCallback(() => {
    const name = ability.name || "tę zdolność";
    if (window.confirm(`Czy na pewno chcesz usunąć "${name}"?`)) {
      removeAbility(abilityIndex);
    }
  }, [ability.name, abilityIndex, removeAbility]);
  const handleHelperNoteCommit = useCallback(
    (value: string) => {
      const storedAbility =
        useCharacterStore.getState().character.abilities.abilities[
          abilityIndex
        ];
      if (!storedAbility) return;
      startTransition(() => {
        updateAbility(abilityIndex, {
          ...storedAbility,
          helperNote: value,
          hasHelperNote: true,
        });
      });
    },
    [abilityIndex, updateAbility],
  );

  return (
    <UiTile collapsible={false}>
      <Group
        style={{ marginBottom: "var(--sp-xs)" }}
        justify="space-between"
        align="flex-start"
      >
        <Stack gap={4}>
          <Group gap={6} wrap="wrap">
            <Text fw={700}>{ability.name || "Nowa zdolność"}</Text>
            <Badge
              variant="light"
              color={ability.isPassive ? "grape" : "orange"}
              size={isBattleVariant ? "sm" : "md"}
            >
              {ability.isPassive ? "Pasywna" : "Aktywna"}
            </Badge>
            {ability.puCost ? (
              <Badge
                variant="outline"
                color={isBattleVariant ? "orange" : "blue"}
              >
                {ability.puCost} PU
              </Badge>
            ) : null}
            {isModifiedOrCustom ? (
              <BetterTooltip label={customTooltipLabel}>
                <Pencil size={14} />
              </BetterTooltip>
            ) : null}
          </Group>
        </Stack>
        {showActions ? (
          <Group gap={4}>
            {onEdit ? (
              <ActionIcon
                variant="subtle"
                aria-label="Edytuj zdolność"
                onClick={handleEdit}
              >
                <Edit3 size={16} />
              </ActionIcon>
            ) : null}
            <ActionIcon
              variant="subtle"
              color="red"
              aria-label="Usuń zdolność"
              onClick={handleDelete}
            >
              <Trash2 size={16} />
            </ActionIcon>
          </Group>
        ) : null}
      </Group>

      <Text
        size={isBattleVariant ? "xs" : "sm"}
        c={isBattleVariant ? "secondary" : undefined}
        style={{ whiteSpace: "pre-wrap" }}
      >
        {ability.description ? (
          <ShortcutAwareText text={ability.description} />
        ) : (
          "Brak opisu."
        )}
      </Text>

      {ability.hasHelperNote ? (
        <AbilityNote
          initialValue={ability.helperNote ?? ""}
          onCommit={handleHelperNoteCommit}
        />
      ) : null}
    </UiTile>
  );
}
