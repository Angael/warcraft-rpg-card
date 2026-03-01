import { UiTile } from "@/components/UiTile";
import { ShortcutAwareText } from "@/components/ui/ShortcutAwareText";
import type { ResolvedAbility } from "@/lib/abilityCatalog";
import {
  ActionIcon,
  Badge,
  Group,
  Stack,
  Text,
  Textarea,
  Tooltip,
} from "@mantine/core";
import { Edit3, Pencil, Trash2 } from "lucide-react";

interface AbilityCardProps {
  ability: ResolvedAbility;
  isModifiedOrCustom?: boolean;
  customTooltipLabel?: string;
  onEdit?: () => void;
  onDelete?: () => void;
  onHelperNoteChange?: (value: string) => void;
  variant?: "default" | "battle";
  readOnly?: boolean;
}

export function AbilityCard({
  ability,
  isModifiedOrCustom = false,
  customTooltipLabel = "Zdolność niestandardowa",
  onEdit,
  onDelete,
  onHelperNoteChange,
  variant = "default",
  readOnly = false,
}: AbilityCardProps) {
  const showActions = !readOnly && Boolean(onEdit || onDelete);
  const isBattleVariant = variant === "battle";
  const helperNote = ability.helperNote?.trim() ?? "";
  const showReadOnlyNote = readOnly && helperNote.length > 0;

  return (
    <UiTile collapsible={false}>
      <Group justify="space-between" align="flex-start" mb="xs">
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
              <Tooltip label={customTooltipLabel} withArrow>
                <Pencil size={14} />
              </Tooltip>
            ) : null}
          </Group>
        </Stack>
        {showActions ? (
          <Group gap={4}>
            <ActionIcon
              variant="subtle"
              aria-label="Edytuj zdolność"
              onClick={onEdit}
            >
              <Edit3 size={16} />
            </ActionIcon>
            <ActionIcon
              variant="subtle"
              color="red"
              aria-label="Usuń zdolność"
              onClick={onDelete}
            >
              <Trash2 size={16} />
            </ActionIcon>
          </Group>
        ) : null}
      </Group>

      <Text
        size={isBattleVariant ? "xs" : "sm"}
        c={isBattleVariant ? "gray.7" : undefined}
        style={{ whiteSpace: "pre-wrap" }}
      >
        {ability.description ? (
          <ShortcutAwareText text={ability.description} />
        ) : (
          "Brak opisu."
        )}
      </Text>

      {ability.hasHelperNote && onHelperNoteChange ? (
        <Textarea
          mt="sm"
          label="Notatka pomocnicza"
          minRows={2}
          autosize
          value={ability.helperNote}
          onChange={(event) => onHelperNoteChange(event.currentTarget.value)}
        />
      ) : null}

      {showReadOnlyNote ? (
        <Stack gap={4} mt="sm">
          <Text size="xs" fw={700} c={isBattleVariant ? "gray.7" : "dimmed"}>
            Notatka
          </Text>
          <Text
            size={isBattleVariant ? "xs" : "sm"}
            c={isBattleVariant ? "gray.7" : "dimmed"}
            style={{ whiteSpace: "pre-wrap" }}
          >
            {helperNote}
          </Text>
        </Stack>
      ) : null}
    </UiTile>
  );
}
