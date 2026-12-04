import { AbilityModifications } from "@/components/abilities/AbilityModifications";
import { AbilityNote } from "@/components/abilities/AbilityNote";
import type { DerivedAbilityView } from "@/components/abilities/derivedAbilityView";
import { FormulaText } from "@/components/shared/FormulaText";
import type { ResolvedAbility } from "@/lib/abilityCatalog";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, Group, IconButton, Stack, Text, Tooltip, UiTile } from "@/ui";
import { Edit3, Pencil, Trash2 } from "lucide-react";
import { startTransition, useCallback } from "react";

interface AbilityCardProps {
  abilityIndex: number;
  ability: ResolvedAbility;
  /** Engine view (#35); absent for custom abilities. */
  derived?: DerivedAbilityView;
  /** The description is the player's own text, replacing the rule text. */
  playerDescription?: boolean;
  isModifiedOrCustom?: boolean;
  customTooltipLabel?: string;
  onEdit?: (index: number) => void;
  variant?: "default" | "battle";
  readOnly?: boolean;
}

export function AbilityCard({
  abilityIndex,
  ability,
  derived,
  playerDescription = false,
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
            <Text weight="bold">{ability.name || "Nowa zdolność"}</Text>
            <Badge
              variant="light"
              tone={ability.isPassive ? "magic" : "accent"}
              size={isBattleVariant ? "sm" : "md"}
            >
              {ability.isPassive ? "Pasywna" : "Aktywna"}
            </Badge>
            {ability.puCost ? (
              <Badge
                variant="outline"
                tone={isBattleVariant ? "accent" : "info"}
              >
                {ability.puCost} PU
              </Badge>
            ) : null}
            {derived?.legacy ? (
              <Tooltip label="Zdolność z dawnego zapisu: podręcznik jej nie przyznaje, a nie została wykupiona.">
                <Badge variant="outline" tone="warning" size="sm">
                  Dawna
                </Badge>
              </Tooltip>
            ) : null}
            {playerDescription ? (
              <Tooltip label="Opis wpisany przez gracza zastępuje tekst z zasad. Koszt, czas odnowienia i uwagi poniżej są wyliczane z zasad.">
                <Badge variant="outline" tone="info" size="sm">
                  Własny opis
                </Badge>
              </Tooltip>
            ) : null}
            {isModifiedOrCustom ? (
              <Tooltip label={customTooltipLabel}>
                <Pencil size={14} />
              </Tooltip>
            ) : null}
          </Group>
        </Stack>
        {showActions ? (
          <Group gap={4}>
            {onEdit ? (
              <IconButton
                variant="subtle"
                tooltip="Edytuj zdolność"
                onClick={handleEdit}
              >
                <Edit3 size={16} />
              </IconButton>
            ) : null}
            <IconButton
              variant="subtle"
              tone="danger"
              tooltip="Usuń zdolność"
              onClick={handleDelete}
            >
              <Trash2 size={16} />
            </IconButton>
          </Group>
        ) : null}
      </Group>

      <Text
        size={isBattleVariant ? "xs" : "sm"}
        color={isBattleVariant ? "secondary" : undefined}
        style={{ whiteSpace: "pre-wrap" }}
      >
        {ability.description ? (
          <FormulaText
            text={ability.description}
            chanceBonuses={derived?.chanceBonuses}
          />
        ) : (
          "Brak opisu."
        )}
      </Text>

      {derived ? (
        <AbilityModifications
          chips={derived.chips}
          modifications={derived.modifications}
          compact={isBattleVariant}
        />
      ) : null}

      {ability.hasHelperNote ? (
        <AbilityNote
          initialValue={ability.helperNote ?? ""}
          onCommit={handleHelperNoteCommit}
        />
      ) : null}
    </UiTile>
  );
}
