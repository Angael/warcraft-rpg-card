/**
 * Why: shows the v1 → v2 save migration report (#35) once, so the player sees
 * what was kept as a modifier, what is now derived and what to check, then
 * dismisses it for good (`migration.dismissedAt`).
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
import { Badge, Card, Group, IconButton, IconMark, Stack, Text } from "@/ui";
import { ArchiveRestore, ChevronRight, X } from "lucide-react";
import s from "./MigrationNotice.module.css";

const KIND_LABEL: Record<MigrationReportKind, string> = {
  legacyGrant: "Dodatkowe przyznania zachowane jako modyfikatory",
  legacyAbility: "Zdolności spoza podręcznika zachowane jako własne",
  handEdit: "Ręczne poprawki zachowane jako modyfikatory",
  equipment: "Wartości z ekwipunku i tymczasowe zachowane jako modyfikatory",
  abilityDerived: "Ręczne zmiany zdolności zastąpione wyliczonymi",
  abilityOverride: "Ręczne zmiany zdolności zachowane",
  skillRanksAssumedBought: "Rangi umiejętności uznane za kupione za PU",
  unresolvedChoice: "Wybory do sprawdzenia",
  staleTabWrite: "Starsza karta nadpisała zapis – przeniesiono go ponownie",
};

const KIND_ORDER = Object.keys(KIND_LABEL) as MigrationReportKind[];

const formatValue = (value: MigrationReportItem["oldValue"]) =>
  value === null ? "—" : String(value);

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
                ? " Oto co zrobiliśmy z wartościami ze starego zapisu (kopia została zachowana)."
                : " Nic nie wymagało zmian."}
            </Text>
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
                <li key={`${item.kind}:${item.id}`} className={s.item}>
                  <Text as="span" size="xs" className={s.itemId}>
                    {item.id}
                  </Text>
                  <Text as="span" size="xs" color="muted">
                    {formatValue(item.oldValue)} → {formatValue(item.newValue)}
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
