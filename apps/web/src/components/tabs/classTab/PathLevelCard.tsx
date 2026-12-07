/**
 * Why: one reached handbook path level (or talent level) on the class tab: its picks, or all its
 * options when the level has no choice, with the actions to pick, change or clear them.
 * Use in: the class tab's "Decyzje ścieżki" and "Talenty" tiles.
 * Keep out: the dialog (./PathDecisionModal.tsx) and store writes (the caller's callbacks).
 */
import { Badge, Button, Card, Group, Stack, Text } from "@/ui";
import { PathOptionCard } from "./PathOptionCard";

export interface PathLevelCardProps {
  /** "Poziom 4" / "Talent 10 lvl". */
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
            {hasChoice ? (
              <Badge variant="light" tone={pending ? "warning" : "success"}>
                {pending ? "Do wyboru" : "Wybrano"}
              </Badge>
            ) : (
              <Badge variant="light" tone="neutral">
                Automatycznie
              </Badge>
            )}
          </Group>
          {hasChoice ? (
            <Group gap="xs">
              {!pending && onClear ? (
                <Button
                  size="xs"
                  tone="danger"
                  variant="light"
                  onClick={onClear}
                >
                  Wyczyść
                </Button>
              ) : null}
              {onPick ? (
                <Button
                  size="xs"
                  variant={pending ? "filled" : "default"}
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
