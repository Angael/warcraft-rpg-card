/**
 * Why: one reached handbook path level (or talent level) on the class tab: its picks, or all its
 * options when the level has no choice, with the actions to pick, change or clear them. A settled level reads as
 * a result: no "chosen" badge (the tile header says the path is complete), a quiet "Zmień" and clearing behind
 * an icon; an open level is loud (warning badge, filled button).
 * Use in: the class tab's "Decyzje ścieżki" and "Talenty" tiles.
 * Keep out: the dialog (./PathDecisionModal.tsx) and store writes (the caller's callbacks).
 */
import { Badge, Button, Card, Group, IconButton, Stack, Text } from "@/ui";
import { Eraser, Pencil } from "lucide-react";
import { PathOptionCard } from "./PathOptionCard";

export interface PathLevelCardProps {
  /** "Poziom 4" / "Talent · poziom 10". */
  title: string;
  /** Path name or talent tree(s). */
  subtitle?: string;
  /** Entries shown: the picks, or every option of a level without a choice. */
  entryIds: readonly string[];
  talentLevel?: boolean;
  /** Grant choice picks for the effect chips. */
  picks?: Readonly<Record<string, string>>;
  /** False when there is nothing to pick: no choice of options and no open pick inside them. */
  hasChoice: boolean;
  /** Options or picks inside them are missing. */
  pending: boolean;
  onPick?: () => void;
  onClear?: () => void;
}

export function PathLevelCard({
  title,
  subtitle,
  entryIds,
  talentLevel,
  picks,
  hasChoice,
  pending,
  onPick,
  onClear,
}: PathLevelCardProps) {
  return (
    <Card padding="sm" data-testid="path-level-card">
      <Stack gap="sm">
        <Group justify="space-between" align="center">
          <Group gap={8}>
            <Text weight="bold">{title}</Text>
            {subtitle ? (
              <Badge variant="outline" uppercase={false}>
                {subtitle}
              </Badge>
            ) : null}
            {!hasChoice ? (
              <Badge variant="light" tone="neutral">
                Automatycznie
              </Badge>
            ) : pending ? (
              <Badge variant="light" tone="warning">
                Do wyboru
              </Badge>
            ) : null}
          </Group>
          {hasChoice ? (
            <Group gap={4}>
              {!pending && onClear ? (
                <IconButton
                  size="sm"
                  variant="subtle"
                  tone="danger"
                  tooltip="Wyczyść wybór"
                  onClick={onClear}
                >
                  <Eraser size={15} />
                </IconButton>
              ) : null}
              {onPick ? (
                <Button
                  size="xs"
                  variant={pending ? "filled" : "subtle"}
                  leftSection={pending ? undefined : <Pencil size={13} />}
                  onClick={onPick}
                >
                  {!pending
                    ? "Zmień"
                    : entryIds.length === 0
                      ? "Wybierz"
                      : "Uzupełnij"}
                </Button>
              ) : null}
            </Group>
          ) : null}
        </Group>
        {entryIds.length === 0 ? (
          <Text size="sm" color="muted">
            Nie wybrano jeszcze.
          </Text>
        ) : (
          <Stack gap="xs">
            {entryIds.map((entryId) => (
              <PathOptionCard
                key={entryId}
                entryId={entryId}
                picks={picks}
                alternative={talentLevel && entryId.startsWith("pathOption:")}
              />
            ))}
          </Stack>
        )}
      </Stack>
    </Card>
  );
}
