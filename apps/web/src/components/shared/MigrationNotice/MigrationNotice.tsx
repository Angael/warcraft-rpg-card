/**
 * Why: shows the v1 → v2 save migration report (#35) once, so the player sees
 * what was kept as a modifier, what is now derived and what to check, then
 * dismisses it for good (`migration.dismissedAt`). Each row says in Polish
 * what happened (migrationReportText.ts); the v1 backup kept in the save can
 * be downloaded as JSON ("pobierz kopię sprzed migracji").
 * Use in: the sheet shell (ConnectedMigrationNotice); MigrationNotice is the
 * store-free view for stories.
 * Keep out: migration logic (domain/save/migrateV1.ts).
 */
import { useCharacterStore } from "@/store/characterStore";
import type {
  MigrationReportItem,
  MigrationReportKind,
  SaveMigrationInfo,
} from "@/types/saveMigration";
import {
  Badge,
  Button,
  Card,
  Group,
  IconButton,
  IconMark,
  Stack,
  Text,
} from "@/ui";
import { ArchiveRestore, ChevronRight, Download, X } from "lucide-react";
import s from "./MigrationNotice.module.css";
import { reportItemLabel, reportItemText } from "./migrationReportText";

const KIND_LABEL: Record<MigrationReportKind, string> = {
  legacyGrant: "Dodatkowe przyznania zachowane jako modyfikatory",
  legacyAbility: "Zdolności spoza podręcznika zachowane jako własne",
  handEdit: "Ręczne poprawki zachowane jako modyfikatory",
  equipment: "Wartości z ekwipunku i tymczasowe zachowane jako modyfikatory",
  classResourceMaxReplaced: "Maksimum zasobu klasowego wyliczane z zasad",
  abilityDerived: "Zmiany zdolności równe wynikowi z zasad",
  abilityOverride: "Twoje zmiany zdolności przeniesione do notatek",
  skillRanksAssumedBought: "Rangi umiejętności uznane za kupione za PU",
  unresolvedChoice: "Wybory do sprawdzenia",
  staleTabWrite: "Starsza karta nadpisała zapis – przeniesiono go ponownie",
};

const KIND_ORDER = Object.keys(KIND_LABEL) as MigrationReportKind[];

/** Saves the v1 save JSON kept in `migration.v1Backup` as a file. */
const downloadV1Backup = (backup: unknown) => {
  const blob = new Blob([JSON.stringify(backup, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "postac-kopia-sprzed-migracji.json";
  link.click();
  URL.revokeObjectURL(url);
};

const itemKey = (item: MigrationReportItem) => `${item.kind}:${item.id}`;

export type MigrationNoticeProps = {
  migration: SaveMigrationInfo;
  onDismiss: () => void;
};

export function MigrationNotice({
  migration,
  onDismiss,
}: MigrationNoticeProps) {
  const groups = KIND_ORDER.map((kind) => ({
    kind,
    items: migration.report.filter((item) => item.kind === kind),
  })).filter((group) => group.items.length > 0);

  return (
    <Card
      className={s.notice}
      padding="md"
      component="section"
      aria-label="Raport migracji zapisu"
    >
      <Stack gap="sm">
        <Group gap="sm" wrap="nowrap" align="flex-start">
          <IconMark tone="info" size="md">
            <ArchiveRestore size={18} />
          </IconMark>
          <Stack gap={2} className={s.headline}>
            <Text weight="semibold">
              Postać przeniesiona do nowego formatu zapisu
            </Text>
            <Text size="sm" color="muted">
              Statystyki są teraz wyliczane z podręcznika i Twoich wyborów.
              {groups.length > 0
                ? " Oto co zrobiliśmy z wartościami ze starego zapisu. Nic nie zostało utracone: każda wartość jest zachowana albo wyliczana z zasad, a pełna kopia starego zapisu jest w zapisie postaci."
                : " Nic nie wymagało zmian."}
            </Text>
            {migration.v1Backup != null ? (
              <Group gap="sm">
                <Button
                  variant="subtle"
                  size="compact-sm"
                  leftSection={<Download size={14} />}
                  onClick={() => downloadV1Backup(migration.v1Backup)}
                >
                  Pobierz kopię sprzed migracji
                </Button>
              </Group>
            ) : null}
          </Stack>
          <IconButton
            tooltip="Zamknij raport"
            variant="subtle"
            tone="neutral"
            onClick={onDismiss}
          >
            <X size={16} />
          </IconButton>
        </Group>
        {groups.map((group) => (
          <details key={group.kind} className={s.group}>
            <summary className={s.summary}>
              <ChevronRight size={14} aria-hidden className={s.chevron} />
              <Text as="span" size="sm" className={s.label}>
                {KIND_LABEL[group.kind]}
              </Text>
              <Badge tone="neutral" size="sm" uppercase={false}>
                {group.items.length}
              </Badge>
            </summary>
            <ul className={s.list}>
              {group.items.map((item) => (
                <li key={itemKey(item)} className={s.item}>
                  <Text
                    as="span"
                    size="xs"
                    weight="medium"
                    className={s.itemId}
                  >
                    {reportItemLabel(item)}
                  </Text>
                  <Text
                    as="span"
                    size="xs"
                    color="muted"
                    className={s.itemText}
                  >
                    {reportItemText(item)}
                  </Text>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </Stack>
    </Card>
  );
}

/** The notice for the active character, until the player dismisses it. */
export function ConnectedMigrationNotice() {
  const migration = useCharacterStore((state) => state.character.migration);
  const dismiss = useCharacterStore((state) => state.dismissMigrationNotice);
  if (!migration || migration.dismissedAt) return null;
  return <MigrationNotice migration={migration} onDismiss={dismiss} />;
}
