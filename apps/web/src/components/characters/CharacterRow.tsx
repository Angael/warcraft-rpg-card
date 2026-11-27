import { CLASS_NAME } from "@/data/classes";
import { RACE_NAME } from "@/data/races";
import { Badge, IconButton, PlainButton, Text } from "@/ui";
/**
 * Why: one visual row for a character (avatar, name, race · class, last save) shared by the character
 * list on `/` and the cloud pickers in the creation wizard.
 * Use in: CharacterRoster, WizardImportPanel, RemoteCharacterImportPanel.
 * Keep out: loading/import logic; callers pass `onSelect` / `onDelete`.
 */
import { Avatar, Loader } from "@mantine/core";
import { Trash2 } from "lucide-react";
import classes from "./CharacterRow.module.css";

const formatDate = (iso: string) => {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString("pl-PL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
};

export const characterSubtitle = (raceId?: string, classId?: string) => {
  const raceName = RACE_NAME[raceId as keyof typeof RACE_NAME] ?? raceId ?? "";
  const className =
    CLASS_NAME[classId as keyof typeof CLASS_NAME] ?? classId ?? "";
  return [raceName, className].filter(Boolean).join(" · ");
};

export interface CharacterRowProps {
  name: string;
  raceId?: string;
  classId?: string;
  imageUrl?: string;
  savedAt?: string;
  isCurrent?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  onDelete?: () => void;
}

export function CharacterRow({
  name,
  raceId,
  classId,
  imageUrl,
  savedAt,
  isCurrent,
  isLoading,
  disabled,
  onSelect,
  onDelete,
}: CharacterRowProps) {
  const subtitle = characterSubtitle(raceId, classId);

  return (
    <div
      className={[classes.row, isCurrent ? classes.rowActive : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <PlainButton
        className={classes.main}
        onClick={onSelect}
        disabled={isLoading || disabled}
      >
        <Avatar
          src={imageUrl || undefined}
          radius="md"
          size={48}
          color="orange"
        >
          {(name.trim().charAt(0) || "?").toUpperCase()}
        </Avatar>
        <span className={classes.text}>
          <span className={classes.nameLine}>
            <Text component="span" fw={700} size="sm" truncate>
              {name || "Nowy Bohater"}
            </Text>
            {isCurrent ? (
              <Badge size="xs" variant="light" tone="accent">
                aktywna
              </Badge>
            ) : null}
          </span>
          {subtitle ? (
            <Text component="span" size="xs" c="muted" truncate>
              {subtitle}
            </Text>
          ) : null}
          {savedAt ? (
            <Text component="span" size="xs" className={classes.date}>
              {formatDate(savedAt)}
            </Text>
          ) : null}
        </span>
        {isLoading ? <Loader size="xs" color="orange" /> : null}
      </PlainButton>
      {onDelete && !isLoading ? (
        <IconButton
          size="sm"
          variant="subtle"
          tone="danger"
          className={classes.delete}
          onClick={onDelete}
          aria-label={`Usuń ${name}`}
          tooltip="Usuń z chmury"
        >
          <Trash2 size={14} />
        </IconButton>
      ) : null}
    </div>
  );
}
