/**
 * Why: one owned ability on the sheet: the rule text (a transformation's own
 * text when a path replaced it), its stats with the rules' changes marked, one
 * line per changing source, and the player's note under it. A catalog
 * ability is never edited, only annotated; a custom one has an editor.
 * Use in: AbilityList (manage and battle views).
 */
import { AbilityModifications } from "@/components/abilities/AbilityModifications";
import { AbilityNote } from "@/components/abilities/AbilityNote";
import { AbilityStats } from "@/components/abilities/AbilityStats";
import { abilityTextView } from "@/components/abilities/abilityText";
import type { DerivedAbilityView } from "@/components/abilities/derivedAbilityView";
import { FormulaText } from "@/components/shared/FormulaText";
import type { ResolvedAbility } from "@/lib/abilityCatalog";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, Group, IconButton, Stack, Text, Tooltip, UiTile } from "@/ui";
import { Edit3, Pencil, StickyNote, Trash2 } from "lucide-react";
import { useCallback, useMemo, useState } from "react";

interface AbilityCardProps {
  abilityIndex: number;
  ability: ResolvedAbility;
  /** Engine view (#35); absent for custom abilities. */
  derived?: DerivedAbilityView;
  /** A custom ability (no catalog entry): marked, and editable via `onEdit`. */
  isCustom?: boolean;
  onEdit?: (index: number) => void;
  variant?: "default" | "battle";
  /** No delete/edit (battle view, abilities the save doesn't list yet). */
  readOnly?: boolean;
  /** The note can be written (manage view, listed or granted abilities). */
  noteEditable?: boolean;
}

export function AbilityCard({
  abilityIndex,
  ability,
  derived,
  isCustom = false,
  onEdit,
  variant = "default",
  readOnly = false,
  noteEditable = false,
}: AbilityCardProps) {
  const setAbilityNote = useCharacterStore((state) => state.setAbilityNote);
  const removeAbility = useCharacterStore((state) => state.removeAbility);
  const [editingNote, setEditingNote] = useState(false);
  // Catalog text splits into prose and stats; a custom ability's text is the player's own.
  const text = useMemo(
    () =>
      isCustom
        ? { prose: ability.description, stats: [] }
        : abilityTextView(ability.description, derived),
    [ability.description, derived, isCustom],
  );
  const note = ability.helperNote ?? "";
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
  const handleNoteSave = useCallback(
    (value: string) => setAbilityNote(abilityIndex, ability.abilityId, value),
    [abilityIndex, ability.abilityId, setAbilityNote],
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
            {isCustom ? (
              <Tooltip label="Zdolność własna (spoza podręcznika)">
                <Pencil size={14} />
              </Tooltip>
            ) : null}
          </Group>
        </Stack>
        {showActions || (noteEditable && !note) ? (
          <Group gap={4}>
            {noteEditable && !note && !editingNote ? (
              <IconButton
                variant="subtle"
                tooltip="Dodaj notatkę"
                onClick={() => setEditingNote(true)}
              >
                <StickyNote size={16} />
              </IconButton>
            ) : null}
            {showActions && isCustom && onEdit ? (
              <IconButton
                variant="subtle"
                tooltip="Edytuj zdolność"
                onClick={handleEdit}
              >
                <Edit3 size={16} />
              </IconButton>
            ) : null}
            {showActions ? (
              <IconButton
                variant="subtle"
                tone="danger"
                tooltip="Usuń zdolność"
                onClick={handleDelete}
              >
                <Trash2 size={16} />
              </IconButton>
            ) : null}
          </Group>
        ) : null}
      </Group>

      <Text
        size={isBattleVariant ? "xs" : "sm"}
        color={isBattleVariant ? "secondary" : undefined}
        style={{ whiteSpace: "pre-wrap" }}
      >
        {text.prose ? (
          <FormulaText
            text={text.prose}
            chanceBonuses={derived?.chanceBonuses}
          />
        ) : (
          "Brak opisu."
        )}
      </Text>

      <AbilityStats
        stats={text.stats}
        chanceBonuses={derived?.chanceBonuses}
        compact={isBattleVariant}
      />

      {derived ? (
        <AbilityModifications
          modifications={derived.modifications}
          compact={isBattleVariant}
        />
      ) : null}

      <AbilityNote
        note={note}
        editing={editingNote}
        onEditingChange={setEditingNote}
        onSave={noteEditable ? handleNoteSave : undefined}
        chanceBonuses={derived?.chanceBonuses}
        compact={isBattleVariant}
      />
    </UiTile>
  );
}
